"use strict";

// 《奥德翁实地指南》（The Field Guide to Odeon V1.5）奇异装备包：
// 1 件奇异机甲科技系统（土葬 Inhumation）+ 17 件奇异驾驶员装备（12 件扶柩者义体 [其中 3 件不计入异域上限] + 5 件财阀奇异演出装备）。

module.exports = {
	weapons: [],
	systems: [
	{
		"id": "ms_exo_ode_inhumation",
		"name": "Inhumation",
		"zh_name": "土葬",
		"pack": "odeon",
		"official": false,
		"pdf_page": 6,
		"type": "Tech",
		"sp": 2,
		"counts_as_exotic": true,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_quick_tech"
			},
			{
				"id": "tg_round",
				"val": 1
			}
		],
		"effect": "选择感应内的一名敌方或自愿友方角色。该角色获得或移除“生物”标签，直至其下个回合结束。由科技动作施加的既有状况与效果不会被清除，但在此效果持续期间，受影响角色对其免疫，且在此期间承受的所有热度均转为不可减免的 AP 能量伤害。角色可以通过自选一项 HASE 豁免来抵抗此效果。每名角色每场景仅能受“土葬”影响一次。",
		"actions": [
			{
				"name": "土葬",
				"activation": "Quick Tech",
				"frequency": "1/round",
				"detail": "选择感应内的一名敌方或自愿友方角色。该角色获得或移除“生物”标签，直至其下个回合结束。由科技动作施加的既有状况与效果不会被清除，但在此效果持续期间，受影响角色对其免疫，且在此期间承受的所有热度均转为不可减免的 AP 能量伤害。角色可以通过自选一项 HASE 豁免来抵抗此效果。每名角色每场景仅能受“土葬”影响一次。"
			}
		],
		"description": "“这并非攻破电子安保或是突破战斗人员物理防线的问题，而是摧毁其自我认同的问题。他们必须死死抓牢令自己立足于世的根基，否则便会沦为我们掌中的陶土。”"
	}
],
	mods: [],
	pilot_gear: [
	{
		"id": "pg_exo_ode_swarm_limb",
		"name": "Swarm Limb",
		"zh_name": "集群义肢",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员的一条肢体被替换为完全由联网纳米无人机群构成的义体。该义肢可随心意变换为任意连续形态，最长可延展至 5 米，或展开覆盖直径半米的面积。即便处于延展状态，该义肢仍可承重、推拉、抓握或执行原肢体通常能完成的任何动作；但由于它由数以万计的微小单元组成，其本身并不比原生肢体更强壮或更具韧性。该义肢可以“撑起”传统衣物，但一旦裸露便会立刻引人注目（且令人过目难忘）。只要驾驶员有足够肢体，此植入体可多次选取，且不计入奇异装备的数量上限。",
		"description": "集群义肢巧妙结合了格式塔无人机网络与神经中继—复制复合体，只要维持最低无人机密度，便能实质上赋予驾驶员一条可随心意扭曲伸缩的流态肢体。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": false
	},
	{
		"id": "pg_exo_ode_integrated_weapon",
		"name": "Integrated Weapon",
		"zh_name": "内置武器",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "选择一件驾驶员武器，将其内置于驾驶员的某条义肢或身体部位中。该武器可以条件反射般瞬间“出鞘”投入使用，且除专业探测设备或对义体改造了如指掌之人外，任何人都无法察觉其存在。所有使用该内置武器进行的动作或技能检定均获得 +1 准度。如果该义肢或身体部位受损或遭受重创，该武器也会随之失效。只要驾驶员有足够肢体，此植入体可多次选取，且不计入奇异装备的数量上限。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": false
	},
	{
		"id": "pg_exo_ode_motuserpens",
		"name": "Motuserpens",
		"zh_name": "游蛇义体",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员的双腿与髋部被替换为尖端义体，只需意念一动即可变形为一条全长可达 2 米的蛇形单肢。游蛇义体令你能够以骇人的速度爬行、扭转并穿梭于通常并非为人体设计的狭小通道（例如通风管道、检修夹层、屋顶桁架等）。强烈不建议在穿着未针对此身形变化专门设计的衣物、装甲服、宇航服等装备时激活该义体。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_bileygr_engineering_implant",
		"name": "Bileygr Engineering Implant",
		"zh_name": "比莱格工程植入体",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员的一只眼睛被替换为紧凑型多光谱成像处理器。虽然驾驶员不再拥有双眼立体视觉，但只要闭上另一只眼、仅通过比莱格观察，便可以选择性地查看电磁波谱中的任意波段，并将视野放大最高 40 倍。\n每次游戏限一次，你的驾驶员可以令比莱格运行全光谱扫描，借此透视人体或机械“内部”，将目标体内的热量与能量流动可视化，并侦测结构缺陷、损伤或化学残留。在分析这些信息或据此得出结论时掷出的任意触发均获得 +2 准度。该场景结束后，比莱格恢复常规功能，而驾驶员对先前所见的极致细节也只能留存模糊的回忆。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_kamazotz_echolocator",
		"name": "Kamazotz Echolocator",
		"zh_name": "卡马佐茨回声定位器",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员的双耳与听觉皮层经过改造，使其完全具备回声定位能力。尽管他们的听力并未因此变得更敏锐或更迟钝，但他们可以在伸手不见五指的封闭环境中轻松辨位穿行，并具备有限的能力，仅凭声音便为所在环境“构建”精确的三维地图。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_schrodinger_phasic_body",
		"name": "Schrodinger Phasic Body",
		"zh_name": "薛定谔相位躯体",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "这种危险且受到严格管制的超材料皮下衬层允许人体部分下沉至霎间之中，尽管其生理后果堪称灾难性。每次游戏限一次，你的驾驶员可令自身躯体进入无形状态，持续至多一小时，从而穿透墙壁且完全不受任何外部事物影响。处于无形状态时，驾驶员的感官会受到强力过滤与限制，以尽量降低感知高维空间所带来的心理冲击。长时间激活可能损坏衣物及随身装备、造成严重体表灼伤，并诱发幻觉与精神错乱发作。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_ionthos_defence_system",
		"name": "Ionthos Defence System",
		"zh_name": "伊昂索斯防御系统",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员面部与前臂上的数十个汗腺已被替换为紧凑型微镖发射器，从外观上看酷似黑痣或痤疮疤痕。驾驶员可随时激活这些发射器，向半径 2 米内的任意目标射出微镖。这些微镖的威力足以穿透单薄衣物，但无法穿透装甲或坚硬物体。虽然发射器可以装填任意化学药剂，但最常见的是强效速效麻痹剂。微镖发射器可手动重新装填，不过这一过程相当耗时，且观感略显令人不适。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_tanngrisnir_egress_device",
		"name": "Tanngrisnir Egress Device",
		"zh_name": "坦格里斯尼尔脱困装置",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员的下颌与颅骨下部经过重度改造，牙齿被一系列强力研磨板取代，面部肌群也嵌入了大功率线性电机。驾驶员可随时将双颊与嘴唇向后收缩，随后将双颌当作切割工具使用，能够轻易撕裂绝大多数常见工业金属与舰壳构件。该植入体激活期间，驾驶员无法进食或说话，且必须佩戴护目镜，否则将面临受伤风险。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_mellos_piton_driver",
		"name": "Mellos Piton Driver",
		"zh_name": "梅洛斯岩钉发射器",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员前臂的一根主骨被替换为高密度钼合金长钉与一组磁感应电机，同时腕部根部安装了一个自密封排口。驾驶员可随时将这根长度约与前臂相当的长钉经由手腕猛烈弹出。该长钉足以洞穿绝大多数常见防弹装甲与致密材料。虽然它不可脱离身体，但能轻松承受驾驶员全身的重量。只要驾驶员仍有（未改造的）手臂，此植入体便可多次选取，且不计入奇异装备的数量上限。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": false
	},
	{
		"id": "pg_exo_ode_sinusoidal_shunts",
		"name": "Sinusoidal Shunts",
		"zh_name": "正弦分流管",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "你驾驶员的循环系统植入了一系列分接阀与分流管，可在极端加速度下将含氧血液重新导向大脑。他们能够承受高达 12g 的加速度而不丧失意识，延缓血源性毒素的发作，并抵抗失血过多；然而，用于防止四肢末梢组织坏死的维生液会使他们的手脚异常冰冷，并令皮肤呈现明显的蓝灰色泽。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_cerebral_ejection_system",
		"name": "Cerebral Ejection System",
		"zh_name": "脑部弹射系统",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "即便在许多扶柩者驾驶员看来也嫌过于极端，脑部弹射器是一套围绕大脑与上部脊柱安装的储液囊、抗震护板与神经断连装置，并在颅底周围配有一组紧凑型单组元推进器。一旦系统侦测到不可逆的躯体创伤，便能以足以冲破装甲服的巨大推力，将大脑与脊柱猛烈弹出驾驶员躯体，并自主导航跨越相当远的距离（在真空环境中尤为出色），全程保全大脑与小脑完好无损。部分高端型号还整合了感应系统与高阶伙伴/礼宾单元（COMP/CON），使操作者能够保持清醒并对弃机器保有部分控制权。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_heimdall_predictor",
		"name": "Heimdall Predictor",
		"zh_name": "海姆达尔预测仪",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "当你的驾驶员决定激活海姆达尔时，大量关于潜在未来威胁的预测（如来袭火力、爆炸、失压等）将如潮水般涌入脑海；他们在所有用于规避、缓和、穿梭或以其他方式应对这些威胁的技能检定中获得 +1 准度，但也可能会觉得人群移动、混乱环境等场景令人应接不暇且极度不适。",
		"description": "海姆达尔本质上是一套弹道与环境威胁感应系统，旨在预测驾驶员周遭剧烈的温度、气压、震动与电磁变化，从而赋予使用者有限形式的“概率预知”。海姆达尔的使用者无法真正“看见”未来，但可以对其做出相当精准的推测。不过，大多数扶柩者驾驶员都会让海姆达尔高负荷超频运行，任由自己沉溺于概率数据与各种可能未来所构成的持续感官洪流之中。更有甚者……一些尤为激进的驾驶员会将海姆达尔、比莱格与卡马佐茨系统组合使用，主动剥夺自身视觉，以换取更加“纯粹”的感知域。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 5,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_bespoke_instrument",
		"name": "Bespoke Instrument",
		"zh_name": "定制乐器",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "使用定制乐器进行演出时，任何相关的触发均获得 +1 准度。此外，在战斗中，手持定制乐器的驾驶员可以作为一个快速动作，迫使射程 5 内一名带有“生物”标签的敌人或一台由人类驾驶的机甲进行一次系统豁免。若目标失败，则陷入入迷（Entranced）与缓慢，直至其下个回合结束。",
		"description": "飞天财阀（AZAI）与联盟最顶级的几家乐器制造商签有授权协议，能在极短时间内交付量身定制的乐器。无论是原声、电子、超因果，还是介于其间的任何形态，这些精湛的制琴工艺杰作都是所有演出者梦寐以求的珍品。",
		"actions": [
			{
				"name": "定制演奏",
				"activation": "Quick",
				"detail": "迫使射程 5 内一名带有生物标签的敌人或由人类驾驶的机甲进行一次系统豁免；失败则陷入入迷与缓慢，直至其下个回合结束。"
			}
		],
		"pack": "odeon",
		"official": false,
		"pdf_page": 7,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_rapid_costume_deployer_henshin",
		"name": "Rapid Costume Deployer \"HENSHIN\"",
		"zh_name": "“变身（HENSHIN）”快速换装展开器",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "对于任何想要尝试令无数飞天财阀（AZAI）艺人一举成名的“快闪演唱会”的演出者而言，快速换装展开器（RCD）都是必备利器。这台高速闪印机内置于一条厚实而时尚的腰带或腕带之中，只需按下按钮、做出特定手势或大声喊出暗语，即可让穿戴者瞬间且华丽地更换整套服饰。依照演出者的设定，换装过程还可伴随定制声景、全息特效，乃至震撼气浪。RCD 常与炫彩伪装服饰搭配使用，以达到极致的舞台效果。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 7,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_chroia_neural_bypasses",
		"name": "\"CHROIA\" Neural Bypasses",
		"zh_name": "“色音（CHROIA）”神经旁路",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "CHROIA 是为应对飞天财阀（AZAI）主办的演唱会后数量堪称天文数字的机械性听力损伤病例而设计的。与其耗费漫长时间和高昂成本去建设医疗康复设施——或者，老天保佑，把音乐音量调小一点——财阀转而开始推销这种外置穿戴式联觉诱导器。CHROIA 会轻度调控大脑的感官中枢，让穿戴者能够看见声音、品尝色彩、触碰滋味，或跨越任何神经感官边界，从而以最佳方式领略飞天财阀演出的视听奇观。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 7,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_audio_counterbatteries",
		"name": "Audio/Counterbatteries",
		"zh_name": "声学反制阵列",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "大型飞天财阀（AZAI）演唱会上粉丝们歇斯底里的呐喊，其震耳欲聋的程度几乎不亚于音乐本身。现场喧嚣有利于拉动销量，但对录音或直播而言却是彻头彻尾的噩梦。因此，飞天财阀投入了大量精力研发紧凑型降噪装置，用以在限定区域内抵消外部噪音。个人级装置可在数米半径内营造静谧，而工业级堆叠阵列则能将数十万粉丝的咆哮化为无声。遗憾的是，声学反制阵列并非零延迟，无法完全消除枪声或爆炸这类突发或不规则的巨响。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 7,
		"counts_as_exotic": true
	},
	{
		"id": "pg_exo_ode_awe_effector",
		"name": "Awe Effector",
		"zh_name": "敬畏效应器",
		"type": "Gear",
		"tags": [
			{
				"id": "tg_gear"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "除非面对最为尊贵的客户，否则飞天财阀极少愿意发放“纯粹的”情绪效应器。敬畏效应器被编码为仅执行单一目的：在任何与穿戴者互动过久的人心中唤起惊叹与隐约带有宗教色彩的敬畏之情。在任何借助此类情绪进行的社交检定中，敬畏效应器提供 +1 准度。",
		"pack": "odeon",
		"official": false,
		"pdf_page": 7,
		"counts_as_exotic": true
	}
],
};

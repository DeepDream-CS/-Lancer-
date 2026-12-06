"use strict";

// 《奥德翁实地指南》（V1.5 中文版）：飞天财阀（AZAI）7 部骨架、2 件核心内建武器与 42 件牌照装备

const frames = [
	{
		"id": "mf_ode_calliope",
		"name": "Calliope",
		"zh_name": "卡利俄佩",
		"source": "AZAI",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 36,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 3,
			"hp": 6,
			"evasion": 6,
			"edef": 6,
			"heatcap": 8,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Aux/Aux",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "烈焰尖啸！",
				"description": "卡利俄佩内置了一套声子音响系统，在任意环境下都能被射程 50 内的所有事物震耳欲聋地听见，使用时还会震碎玻璃及易碎物体。在受扰状态下，卡利俄佩仍能受益于科技动作并进行通讯，但仅限通过其音响系统。"
			},
			{
				"name": "行走灾厄",
				"description": "当卡利俄佩攻击一名正受益于硬性掩护的角色时，在此次攻击完全结算后，若该掩护是可展开物或地形，则其受到 10 AP 动能伤害；若该掩护是 NPC 或角色，则其受到 2 AP 动能伤害。"
			},
			{
				"name": "动态失稳",
				"description": "卡利俄佩始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰。当节拍骰为奇数时，其系统检定与豁免承受 +1 难度。当节拍骰为偶数时，其工程检定与豁免承受 +1 难度。"
			}
		],
		"core_system": {
			"name": "螺旋效应器",
			"description": "卡利俄佩过于粗暴直接，难以真正发挥情绪效应器技术的精妙之处——但存在一个例外。飞天财阀发现了一种有限的逆转情绪效应器的方法，能够汲取人类的情感能量，转化为一次毁天灭地的单次能量爆发，其威力远非任何常规动力系统所能持久承受。",
			"active_name": "大家，把力量借给我吧！",
			"activation": "Full",
			"active_effect": "作为完整动作，卡利俄佩与所有愿意支持你的众人心灵建立起超因果共鸣连接。随后你可以使用你任选的一把武器（包括超重型武器）发动一次攻击。无论该武器具有何种溅射、线形或锥形特征，此次攻击仅命中其作用范围内的单个敌人。<br>每有一名相关玩家以角色身份表达支持，此次攻击便获得 +1 准度与 +2 额外爆炸伤害。以此方式获得的伤害与准度没有上限。此次攻击无视掩护、隐形状态以及任何会使其自动失手的敌方效果，且其伤害无法以任何方式减免。<br>如果你的角色在发动攻击前发表了一段激情澎湃、极具戏剧张力的演讲，你可以进行两次攻击掷骰并取较高结果。如果你在发表演讲的同时播放了充满戏剧张力的背景音乐（对于线上跑团，则是分享音乐链接播放），你可以再多掷一次并取最高结果。"
		},
		"description": "<p>“……由此促使演职人员——尤其是枪火先生（Mister Gunfyre）及其他伴奏乐手——依照既有交战规则（ROE）予以还击。随后持续 12 秒的弹幕摧毁了 7 平方公里的受保护荒野，造成超过 3 亿玛那的场馆基础设施损毁，据最新统计致使 54,229 名演唱会观众永久失聪，同时也创下了我们过去八个财年以来的最佳现场专辑销量。各位干得漂亮。”</p><p>卡利俄佩通常专为那些渴望比标准乌拉尼亚（URANIA）或忒耳普西科瑞（TERPSICHORE）更具打击冲击力的客户量身打造，本质上是一座仅靠人造重力稳定器勉强维系成型的涡轮增压等离子体反应堆。在这种规模下，声子激发等离子体场与其说是巨型扬声器，倒更像是灾难级的地震振荡诱发装置。毋庸置疑，任何打算亲临有“卡莉（Callie）”登场的演唱会或战场的人，都得先签下一大摞免责声明。</p>"
	},
	{
		"id": "mf_ode_clio",
		"name": "Clio",
		"zh_name": "克利俄",
		"source": "AZAI",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 39,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 7,
			"evasion": 8,
			"edef": 8,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": -1,
			"save": 10,
			"speed": 5,
			"sp": 6
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "无尽节拍！",
				"description": "克利俄内置了一套声子音响系统，在任意环境下都能被射程 50 内的所有事物听见，并且总会为人类话语配上隐约的弗拉门戈节拍。在受扰状态下，克利俄仍能受益于科技动作并进行通讯，但仅限通过其音响系统。以此方式通讯时，任何用于挑衅激怒敌人的触发都获得 +1 准度。"
			},
			{
				"name": "决斗之花",
				"description": "克利俄始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰。它在每个回合的首次近战攻击中，获得等同于节拍骰当前点数的额外动能伤害。"
			},
			{
				"name": "舞池溅血",
				"description": "克利俄可以使用其主/副挂载点装备一把重型武器，但除该武器原有消耗外还需额外支付 1 SP。"
			}
		],
		"core_system": {
			"name": "定制之刃",
			"description": "飞天财阀定制武器事务所提供的专属武装方案近乎病态偏执。申请者必须接受详尽的生理与心理侧写，并签署一份极具侵入性的遥测与数据采集协议。最终成果是一把世间独一无二、仅针对且只适用于该名驾驶员量身打造的武器。事实上，凡是要求定制与既有成品过于相似武装的客户，向来都有突然“隐退”的先例。",
			"active_name": "舞厅闪击",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，作为协定，你可以移动等同于节拍骰当前点数的格数；此移动无视交战与反应。选择一条你当前尚未拥有任何等级的武器类天赋树：在本场景剩余时间内，你的定制之刃视作适用于该天赋树的武器，且你获得该天赋树的效果。",
			"integrated": [
				"mw_ode_bespoke_blade"
			]
		},
		"description": "<p>“¡Venid, amigos, a bailar! ¡Baila o muere!”</p><p>“来吧，朋友们，起舞吧！不舞即死！”</p><p>作为飞天财阀面向公众的产品线中最接近专用“步兵”平台的机型，克利俄骨架已有近 50 年历史，凭借极高的泛用性以及系统对模块升级的良好适配度得以历久弥新。它通常以“舞者”骨架的名义推向市场，为追求飞天财阀品质却又预算有限的表演者，提供了一套扎实的上一代情绪效应器、声子等离子体武器以及较低端演唱会支援设备的组合。此外，使用克利俄系列所需的“预注册”流程伴随着骇人听闻的隐私侵犯，这也让公司得以掌握诸多后起之秀的实用情报——以及他们可供利用的弱点与怪癖。</p><p>无论是在舞台上还是战场上，克利俄都比其他同门机型残暴且更具侵略性得多，其原始狂野的肉搏体格远远盖过了它的音乐表现。</p>"
	},
	{
		"id": "mf_ode_erato",
		"name": "Erato",
		"zh_name": "埃拉托",
		"source": "AZAI",
		"mechtype": [
			"Controller",
			"Artillery"
		],
		"pdf_page": 42,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 10,
			"edef": 10,
			"heatcap": 4,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": 1,
			"save": 11,
			"speed": 5,
			"sp": 8
		},
		"mounts": [
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "无尽之爱",
				"description": "每当埃拉托以远程攻击命中一名目标时，你可以在计算装甲与抗性前选择将此次攻击的伤害减半。若你如此做，目标陷入入迷（Entranced）状态，直至其下个回合结束。"
			},
			{
				"name": "爱的悸动",
				"description": "埃拉托始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰。每轮开始时，埃拉托可以选择在该轮内：将其所有武器的射程增加等同于节拍骰当前点数的数值；或将其豁免目标增加等同于节拍骰点数一半的数值（最高不超过 20）。"
			},
			{
				"name": "我心之歌！",
				"description": "埃拉托内置了一套声子音响系统，在任意环境下都能被射程 50 内的所有事物听见，它会将人声扭曲为低沉嘶哑的咆哮。在受扰状态下，埃拉托仍能受益于科技动作并进行通讯，但仅限通过其音响系统。以此方式通讯时，任何用于恐吓或晕眩他人的触发都获得 +1 准度。"
			}
		],
		"core_system": {
			"name": "异域反应堆系统：代号“豹人”",
			"description": "埃拉托平台极高的热输出表明，其搭载了某种功率严重过剩的异种/超因果重力反应堆，或许源自卡利俄佩的系统。由该动力源驱动的情绪效应器，其发射光谱已更接近高能紫外激光，早已背离了它们原本精微温和的设计初衷。",
			"active_name": "炽燃爱火",
			"activation": "Quick",
			"active_effect": "处于你感应范围内的每一名入迷（Entranced）状态角色受到 6 点燃烧。处于任意入迷状态角色爆发 1 范围内的每一名角色都会被击退 2 格，且必须通过系统豁免，否则受到等同于节拍骰当前点数的燃烧伤害；豁免成功则伤害减半。",
			"passive_name": "凝视这双眼眸",
			"passive_effect": "埃拉托对处于入迷（Entranced）状态的角色造成的伤害无法以任何方式减免。处于入迷状态的角色，以及邻接于入迷状态角色的角色，始终视作处于埃拉托的感应范围内。"
		},
		"description": "<p>随着飞天财阀在奥德翁及其周边区域的渗透与军事活动日益频繁，人们目击到了一种专用军用骨架，其外形显然源自他们广为人知的忒耳普西科瑞（TERPSICHORE）平台的平行改型。传闻埃拉托动用了源自荷鲁斯（HORUS）数据库的多种非法技术，身上丝毫不见母公司一贯的演艺装饰。它装备了极具破坏力的进攻型情绪效应器阵列，并能释放出被讽刺地称为“爱之小屋（Love Shack）”的吸收/反射纳米集群力场；尽管飞天财阀极力否认这款骨架的存在，但埃拉托那哑光漆黑的剪影已在当地阴谋论论坛中留下了梦魇般的恶名。</p>"
	},
	{
		"id": "mf_ode_melpomene",
		"name": "Melpomene",
		"zh_name": "墨尔波墨涅",
		"source": "AZAI",
		"mechtype": [
			"Defender",
			"Controller"
		],
		"pdf_page": 45,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 8,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": 1,
			"save": 10,
			"speed": 4,
			"sp": 8
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "哀恸护卫",
				"description": "友方机甲可将墨尔波墨涅视为软性掩护。<br>墨尔波墨涅始终伴随有一团受约束的声子等离子云。该云团为大小 1 的不可摧毁物体，且视为可展开物。在每回合开始时，你可以作为一个协定摧毁先前的该物体实例，并在你机甲的爆发 1 范围内的一个空格中放置一个新实例。友方机甲可将其视为硬性掩护。"
			},
			{
				"name": "心弦共鸣！",
				"description": "墨尔波墨涅配备有一套声子音响系统，在任何环境下均可令射程 50 内的所有存在听见其萦绕心头的乐声。墨尔波墨涅在处于受扰状态时仍可受益于科技动作并进行通讯，但仅限通过其音响系统。以此方式通讯时，你在任何旨在拨动角色心弦的触发上获得 +1 准度。"
			},
			{
				"name": "悠扬节律",
				"description": "墨尔波墨涅始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰（Beat Die）。当节拍骰为奇数时，与墨尔波墨涅或其可展开物邻接的友方获得 +1 装甲。当节拍骰为偶数时，与墨尔波墨涅或其可展开物邻接的友方获得对敌方攻击与系统所施加之热度的抗性。"
			}
		],
		"core_system": {
			"name": "情绪效应器",
			"description": "情绪效应器技术常被称作“精神控制射线”，但严格来说这并不准确。相反，它利用超因果量子纠缠直接改变人类大脑的化学状态，只需轻按按钮即可诱发强烈的情绪反应。",
			"active_name": "绝望功放",
			"activation": "Protocol",
			"active_effect": "此协定激活期间，所有受你的核心被动“忧郁”影响的角色还将免疫晕眩、暴露与受扰状态，且“忧郁”效果的爆发半径提升至 3。角色亦可选择免疫任何自制骨架或制造商规则中所列出的其他负面状况。",
			"passive_name": "忧郁",
			"passive_effect": "位于你爆发 2 范围内的友方角色可作为一个协定选择进入入迷（Entranced）状态，即使其通常免疫入迷。若其如此选择，只要其仍留在该爆发范围内，便会免疫非自身施加的缓慢、固定、离散、受损与锁定状态。该效果不会结束友方在进入该爆发范围时已经承受的持续效果。当其离开该爆发范围时，入迷状态及对其他状态的免疫随之结束。"
		},
		"description": "<p>“……然后他们的一台骨架开始广播……我觉得那可能是强尼·卡什的歌，在公开频段上放的？反正是带原声吉他的曲子。长官，我以前也见过部队溃散，但从没见过这种场面。他们冲垮我们阵地的时候，全连上下都哭得像孩子一样。”</p><p>墨尔波墨涅（MELPOMENE）系列骨架最初是忒耳普西科瑞（TERPSICHORE）的实验性衍生型，如今已成为飞天财阀超因果情绪效应器技术的旗舰载体。尽管飞天财阀多年来一直面临来自联盟以及各类军事伦理倡导组织的诉讼，这些俗称“梅洛（Mellows）”的机甲依然同时活跃于舞台演出与实战前线。相较于财阀旗下的大多数骨架，墨尔波墨涅的结构更为坚固，能够实施广域广播式的情绪操纵；当研发人员发现孤独、追悔与思念之情尤为易于诱发后，墨尔波墨涅作为战场阻绝与防御平台的定位便由此确立。</p>"
	},
	{
		"id": "mf_ode_terpsichore",
		"name": "Terpsichore",
		"zh_name": "忒耳普西科瑞",
		"source": "AZAI",
		"mechtype": [
			"Controller",
			"Support"
		],
		"pdf_page": 48,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 9,
			"edef": 8,
			"heatcap": 8,
			"repcap": 4,
			"sensor_range": 8,
			"tech_attack": 0,
			"save": 11,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "动感入场",
				"description": "忒耳普西科瑞始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰（Beat Die）。当节拍骰为偶数时，它可作为一个协定将感应范围内的任意三个可展开物或无人机移动 1 格；当节拍骰为奇数时，它可作为一个协定将自身或感应范围内的 1 名友方角色移动 3 格。此移动忽略反应。"
			},
			{
				"name": "心灵荧光棒",
				"description": "当忒耳普西科瑞强化一名友方时，它可以承受 1 热度，对该目标爆发 2 范围内的一名敌人施加锁定。"
			},
			{
				"name": "听我的歌吧！",
				"description": "忒耳普西科瑞配备有一套声子音响系统，在任何环境下均可令射程 50 内的所有存在清晰听见。忒耳普西科瑞在处于受扰状态时仍可受益于科技动作并进行通讯，但仅限通过其音响系统。"
			}
		],
		"core_system": {
			"name": "“伴舞”DNCR 系统",
			"description": "数字联网协同移位（Digitally Networked Cooperative Repositioning，DNCR）系统允许单台机甲的处理器高效编排并执行一整支搭载情绪效应器的机动人偶梯队的舞步。其呈现效果优雅夺目，镜头表现力更是绝佳。",
			"active_name": "放飞舞步",
			"activation": "Protocol",
			"active_effect": "在你机甲爆发 2 范围内的一个空格中部署第四台伴舞。若你的任何伴舞已被摧毁，它们将立即以满 HP 状态重新部署于同一爆发范围内的空格中。<br>在场景剩余时间内，通过“动感入场”特征移动角色、无人机或可展开物的格数翻倍。<br>此外，由你的伴舞所强制进行的所有豁免均承受 +1 难度。每轮一次，当一名敌方角色在你的三台伴舞的爆发 2 范围内开始其回合或移动进入该范围时，你可以在其下回合开始前迫使其重掷任意一次 d20 掷骰并取第二次结果。<br>（注：原文此处末尾另起一行残留断句“”[前提是其与你的机甲邻接]，疑为 V1.5 重写核心系统时的校对遗留。）<br>- **核心可展开/无人机 · 伴舞无人机（Backup）**（大小 1 · 无人机 · HP 5+毅力 · 回避 6）：战斗开始时部署于你机甲的感应范围内。回合开始时若可能必须移动 1 至节拍骰当前点数格（不受交战影响，照常触发反应）。可消耗 1 次维修以快速动作在邻接空格以满 HP 状态重新部署。",
			"deployables": [
				{
					"name": "伴舞无人机",
					"type": "Drone",
					"activation": "Quick",
					"size": 1,
					"hp": "5+{grit}",
					"evasion": 6,
					"detail": "战斗开始时在感应范围内部署 3 台（核心主动展开第 4 台）。每回合开始须移动 1 至节拍骰当前点数空间（无视交战，触发反应）。位于 ≥2 台伴舞爆发 2 内开始回合的友方获得 1+毅力 护盾；在 ≥1 台爆发 2 内开始回合或移入的敌对须通过系统豁免否则入迷；在 ≥2 台爆发 2 内还须通过敏捷豁免否则缓慢。快速动作消耗 1 次维修可将 1 台伴舞满 HP 重部署至邻接空间。"
				}
			]
		},
		"description": "<p>“耶！耶！耶！耶！！耶！！耶——————！！”</p><p>近五十年来，忒耳普西科瑞（TERPSICHORE）系列一直是飞天财阀的旗舰产品线；尽管其外形与结构历经多次重大革新，但核心设计理念始终如一。这些俗称“科瑞（Corries）”的机甲兼具电子对抗、信号广播与心理战平台三重职能，它们轻盈纤细的机身会以绝大多数敌人难以招架的音量与爆发力猛冲敌阵。作为敏捷高效的演出兼竞速平台，忒耳普西科瑞正是飞天财阀标志性的声子激发等离子体武器与备受争议的超因果“情绪效应器”组合的最初试验场。</p><p>尽管并非所有忒耳普西科瑞都采用人形构造，但市面提供的绝大多数配置均搭载标准“偶像（Idoru）”外装，并提供琳琅满目的加价子变体，涵盖男型、女型、Q版与中性等多种款式。</p>"
	},
	{
		"id": "mf_ode_thalia",
		"name": "Thalia",
		"zh_name": "塔利亚",
		"source": "AZAI",
		"mechtype": [
			"Striker",
			"Support"
		],
		"pdf_page": 51,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 7,
			"edef": 7,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": -2,
			"save": 10,
			"speed": 3,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "奔袭快枪",
				"description": "塔利亚始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰（Beat Die）。在每轮开始时，塔利亚可选择令其本轮的速度提高（6 减去节拍骰点数），或令其本轮的装甲提高等同于节拍骰点数一半的数值。此能力无法将塔利亚的装甲值提高至超过 3。"
			},
			{
				"name": "跟上我的步调",
				"description": "塔利亚获得以下强化选项：<br>你的目标在下一次检定或豁免中获得 +1 准度，并在其下一次标准移动或推进期间，速度提高等同于其毅力的数值。"
			},
			{
				"name": "齐声高歌！",
				"description": "塔利亚配备有一套声子音响系统，在任何环境下均可令射程 25 内的所有存在听见。塔利亚在处于受扰状态时仍可受益于科技动作并进行通讯，但仅限通过其音响系统。射程 25 内的友方在处于受扰状态时同样可以进行通讯。"
			}
		],
		"core_system": {
			"name": "踩准节拍",
			"description": "飞天财阀的工程师们敏锐地认识到，在欠发达社会中，展示硬桥硬马的体魄与音乐感染力往往更具震撼效果；因此他们将塔利亚设计为一台本身就擅长近身肉搏的悍将，无需依赖尖端材料或声子音响系统。",
			"active_name": "以拳高歌",
			"activation": "Full",
			"active_effect": "塔利亚可对爆发 2 范围内的每名敌对角色发动一次权宜攻击，自由选择使用标准配置或“牛仔（COWPOKE）”配置。这些权宜攻击获得 +1 准度。<br>命中时：你可以立即执行一次强化动作。此效果忽略常规动作上限。<br>位于你所强化的任意角色爆发 2 范围内的敌人进入入迷（Entranced）状态，持续至其下回合结束。（这些权宜攻击在触发其他效果时不计作一次交火。）",
			"passive_name": "气氛助推器“牛仔”",
			"passive_effect": "你在进行权宜攻击时，可以使用以下武器配置替代标准配置：<br>1d6 爆炸，精准，AP。<br>若你拥有“重锤（Sledgehammer）”天赋（拳师 2 级），你可以在单次权宜攻击中使用此配置同时攻击两名不同的目标。<br>在你执行过强化动作的任意回合中，你可以作为一个快速动作进行权宜攻击。"
		},
		"description": "<p>“咳，我初来乍到，不过我估摸着，论起唱曲儿和驾‘机甲’，我可不输镇上任何一位，说不定还更厉害几分。不给我个机会露两手瞧瞧吗？”</p><p>银河中仍有许多星区缺乏持续可靠的万物网连接，财阀的媒体触手尚未伸及这些地方。正是在这类边疆地带，飞天财阀投放了塔利亚（THALIA）——终极的音乐初次接触型战斗机甲。这些皮实灵活的演出/战斗两用骨架旨在协助将 AZAI 的产品推向尚未开发的市场。它们集炫目武器与简明坚固的设计于一身，既极其适合冉冉升起的新锐艺人，也能强力压制任何威胁公司商业版图的障碍。</p>"
	},
	{
		"id": "mf_ode_urania",
		"name": "Urania",
		"zh_name": "乌拉尼亚",
		"source": "AZAI",
		"mechtype": [
			"Striker",
			"Defender"
		],
		"pdf_page": 54,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 7,
			"evasion": 10,
			"edef": 10,
			"heatcap": 6,
			"repcap": 3,
			"sensor_range": 8,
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
				"name": "星际脉冲激光",
				"description": "乌拉尼亚始终拥有一枚遵循节拍（Rhythm）标签规则的节拍骰（Beat Die），并在使用非内置武器时造成等同于节拍骰点数一半的额外能量伤害。此额外伤害仅适用于每回合的首次命中。"
			},
			{
				"name": "光子反应堆冷却",
				"description": "作为对一轮开始的反应，乌拉尼亚可以阻止其节拍骰点数递增。若其如此选择，乌拉尼亚进入固定状态，持续至其下回合结束，且邻接的友方将其视为大小 1 的硬性掩护。在其下回合结束时，其节拍骰照常递增。"
			},
			{
				"name": "照亮未来！",
				"description": "乌拉尼亚配备有一套声子音响系统，在任何环境下均可令射程 50 内的所有存在听见。使用时该系统会迸发出激光光束。乌拉尼亚在处于受扰状态时仍可受益于科技动作并进行通讯，但仅限通过其音响系统。"
			}
		],
		"core_system": {
			"name": "管钟发射器",
			"description": "管钟阵列及其太鼓轰鸣者（Taikobanger）输出系统既是武器系统，也是高带宽光学数据传输系统，能够发射出亮度蔚为壮观的声子激发等离子激光。",
			"active_name": "平泽人浪传输",
			"activation": "Protocol",
			"active_effect": "此协定激活期间，太鼓轰鸣电激光竖琴改为结算 4 条互不重叠的线形，而非通常的 3 条。你可以选择从视线与感应范围内任意一名友方所在的格作为起点，发射其中一条线形。被你选为线形起点的友方进入隐形状态，持续至其下回合结束。<br>此外，激活“光子反应堆冷却”时，你将进入缓慢状态而非固定状态。<br>此能力持续至场景结束，或直到你作为一个协定将其关闭。",
			"integrated": [
				"mw_ode_taikobanger_harp"
			]
		},
		"description": "<p>“你们准备好了吗？迎接已知宇宙中最耀眼、最震耳？！最蔚为壮观？！？的灯光大秀！！？现——在——开——演————————！！！！”</p><p>许多媒体集团既渴望飞天财阀骨架所带来的视听奇观，又不愿承担卡利俄佩（CALLIOPE）那种过度泛滥的纯粹破坏力，于是往往转而选购乌拉尼亚（URANIA）型号。作为 AZAI 主力骨架中尺寸最小巧的一款，它舍弃了情绪效应器技术，转而搭载“管钟（Tubular Bell）”系统——一套由等离子激光器与冷却装置构成的复合体系，其理论最大照度输出远超 250,000 勒克斯。搭配外置音响系统后，乌拉尼亚极度擅长操办令 AZAI 声名远播的大型“声光秀”演唱会。作为战斗平台，乌拉尼亚在近距离与中距离作战中均表现出色，只是其武器系统产生的高强光溢散对友军步兵而言堪称臭名昭著的煎熬。</p>"
	}
];

const weapons = [
	{
		"id": "mw_ode_bespoke_blade",
		"name": "Bespoke Blade",
		"zh_name": "定制之刃",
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
				"val": "2d3"
			}
		],
		"effect": "当你重新打印你的机甲时，选择数量等同于你毅力的自身天赋树。每轮一次，当你使用此武器攻击时，为了触发那些天赋的效果，此武器视作任何相关的武器类型与大小。"
	},
	{
		"id": "mw_ode_cherrybomb_capsule_deployer",
		"name": "\"CHERRYBOMB\" Capsule Deployer",
		"zh_name": "“樱桃炸弹”胶囊发射器",
		"mount": "Auxiliary",
		"type": "Launcher",
		"source": "AZAI",
		"license": "Clio",
		"license_id": "mf_ode_clio",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 6
			},
			{
				"id": "tg_heat_self",
				"val": 1
			},
			{
				"id": "tg_inaccurate"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 3
			},
			{
				"type": "Cone",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Burn",
				"val": "1"
			}
		],
		"description": "作为飞天财阀产品目录中较为低端的烟火特效系统之一，“樱桃炸弹”因大量使用镁粉与白磷装药，其危险程度远超同级竞品。"
	},
	{
		"id": "mw_ode_verve_nexus",
		"name": "VERVE Nexus",
		"zh_name": "VERVE 巢房",
		"mount": "Main",
		"type": "Nexus",
		"source": "AZAI",
		"license": "Clio",
		"license_id": "mf_ode_clio",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_accurate"
			},
			{
				"id": "tg_smart"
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
				"val": "1d3+2"
			}
		],
		"on_crit": "目标陷入入迷（Entranced）状态，直至其下个回合结束。若目标已处于入迷状态，则改为承受 2 点热度。",
		"description": "“振动能量剧烈情绪释放（Violent Emotional Release through Vibratory Energetics）”计划是第一代半实用化的情绪效应器技术，但由于其容易诱发被委婉称为“脑部热应激”的症状，该系统在娱乐领域的推广应用受到了限制。"
	},
	{
		"id": "mw_ode_taikoblarer_alphorn",
		"name": "Taikoblarer \"ALPHORN\"",
		"zh_name": "太鼓鸣号炮“阿尔卑斯长号”",
		"mount": "Heavy",
		"type": "Rifle",
		"source": "AZAI",
		"license": "Clio",
		"license_id": "mf_ode_clio",
		"license_level": 3,
		"effect": "当此武器处于未装填状态时，可将其作为一把威胁 2 的重型近战武器使用，造成 2d6+1 动能伤害。",
		"profiles": [
			{
				"name": "已装填态（重型步枪）",
				"type": "Rifle",
				"range": [
					{
						"type": "Range",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "2d6+4"
					}
				],
				"tags": [
					{
						"id": "tg_loading"
					}
				]
			},
			{
				"name": "未装填态（重型近战）",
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
						"val": "2d6+1"
					}
				]
			}
		],
		"description": "作为太鼓系列声子等离子体武器中最早期的型号之一，“阿尔卑斯长号”以黄铜内衬的等离子体放大腔室为显著特征，并需要一套繁复的外部控制阀与“超材料簧片”调节器才能运作。"
	},
	{
		"id": "mw_ode_drops_of_jupiter",
		"name": "Drops of Jupiter",
		"zh_name": "木星雨滴",
		"mount": "Main",
		"type": "Launcher",
		"source": "AZAI",
		"license": "Erato",
		"license_id": "mf_ode_erato",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_arcing"
			}
		],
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
				"val": "1d3+2"
			}
		],
		"on_crit": "目标陷入入迷（Entranced）状态，直至其下个回合结束。若目标已处于入迷状态，则改为陷入缓慢状态。",
		"description": "注：本书 1.5 版本更新日志中注明此武器伤害由 1d3+1 调整为 1d3+2，正文卡片仍印作 1d3+1，请与 GM 确认采用版本。\n这显然是飞天财阀备受喜爱的烟火特效系统的武器化改型，它能将声子等离子体激发至如同燃烧的镁粉般璀璨闪耀的程度。"
	},
	{
		"id": "mw_ode_love_gun",
		"name": "Love Gun",
		"zh_name": "爱之枪",
		"mount": "Auxiliary",
		"type": "Rifle",
		"source": "AZAI",
		"license": "Erato",
		"license_id": "mf_ode_erato",
		"license_level": 2,
		"sp": 1,
		"tags": [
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
				"val": "1"
			}
		],
		"effect": "如果你的目标处于入迷（Entranced）或受损状态，此武器还会造成 2 点燃烧伤害。",
		"description": "这把常规实弹武器完全不在飞天财阀一贯的军事专长范畴之内，但其半导引燃烧弹药的实战效能却毋庸置疑。"
	},
	{
		"id": "mw_ode_clearcutter_laser_platform",
		"name": "Clearcutter Laser \"PLATFORM\"",
		"zh_name": "清伐激光“平台”",
		"mount": "Main",
		"type": "Cannon",
		"source": "AZAI",
		"license": "Calliope",
		"license_id": "mf_ode_calliope",
		"license_level": 1,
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
				"val": "1d3+1"
			}
		],
		"effect": "此攻击结算后，移除本武器作用范围内的软性掩护、标记格、地雷与持续效果。此武器对地形造成三倍伤害。",
		"description": "“听着，伙计，我才不管这儿是什么‘自然保护区’还是你外婆的坟地。三小时后一万五千名尖叫的粉丝就要到场了，他们得有地方站脚。”"
	},
	{
		"id": "mw_ode_heavy_subwoofer_sunblotter",
		"name": "Heavy Subwoofer \"SUNBLOTTER\"",
		"zh_name": "重型低音炮“蔽日者”",
		"mount": "Heavy",
		"type": "Launcher",
		"source": "AZAI",
		"license": "Calliope",
		"license_id": "mf_ode_calliope",
		"license_level": 2,
		"sp": 1,
		"tags": [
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
				"val": "2d6"
			}
		],
		"effect": "当你攻击一名正从地形或可展开物获得硬性掩护的角色时，你可以选择在攻击掷骰前摧毁该硬性掩护。当你如此做时，此次攻击命中仅造成一半伤害。",
		"description": "“蔽日者”是飞天财阀在量产机甲底盘上搭载的最大号声子等离子体音响系统，不过对于外界经久不息的、关于某种名为“弑日者（SUNKILLER）”装置的传闻，公司几乎从未加以辟谣。"
	},
	{
		"id": "mw_ode_taikobooster_aria",
		"name": "Taikobooster \"ARIA\"",
		"zh_name": "太鼓增压炮“咏叹调”",
		"mount": "Superheavy",
		"type": "Cannon",
		"source": "AZAI",
		"license": "Calliope",
		"license_id": "mf_ode_calliope",
		"license_level": 3,
		"sp": 1,
		"tags": [
			{
				"id": "tg_ode_rhythm"
			},
			{
				"id": "tg_loading"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 12
			},
			{
				"type": "Blast",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "3d6"
			}
		],
		"effect": "当节拍骰为奇数时，此武器可以作为自由动作装填。此武器在任何其被装填的回合内均不可开火。",
		"description": "“咏叹调（ARIA）”计划旨在将基础设施级别的声子激发等离子体系统微缩至单台常规大小骨架能够承载的尺度。尽管最终成品本身算得上相当稳定，但它启动与开火时引发的震荡冲击波却绝非如此。"
	},
	{
		"id": "mw_ode_taikobanger_harp",
		"name": "Taikobanger Electrolaser Harp",
		"zh_name": "太鼓轰鸣电激光竖琴",
		"mount": "Heavy",
		"type": "CQB",
		"range": [
			{
				"type": "Line",
				"val": 6
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1"
			}
		],
		"effect": "每次使用本武器攻击时，你结算 3 条互不重叠的独立线形。<br>当节拍骰为 3 或 4 时，本武器造成 2 能量 + 1 燃烧伤害。<br>当节拍骰为 5 或 6 时，本武器获得“热度 1（自身）”标签并造成 2 能量 + 2 燃烧伤害。<br>本武器不会命中其作用范围内的友方；相反，这些友方将被视为处于软性掩护中，持续至其下回合结束。"
	},
	{
		"id": "mw_ode_idol_glow_baton",
		"name": "\"IDOL\" Glow Baton",
		"zh_name": "“偶像”荧光棍",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "AZAI",
		"license": "Urania",
		"license_id": "mf_ode_urania",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 8
			},
			{
				"id": "tg_unique"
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
				"val": "1d3"
			}
		],
		"effect": "投掷本武器并结算伤害后，在被回收之前，本武器会以目标所在格为中心散发出一片溅射 1 的区域。在该区域内结束回合的角色必须通过一次工程豁免，否则直到其下回合结束前，只能对邻接格或你的机甲建立视线。你在投掷本武器后可随时选择不将其回收。",
		"description": "AZAI 生产种类极为庞大的民用与军工业用途化学及电子荧光棒。“偶像（IDOL）”是其中威力最强、管制最严的一款，兼具紧急照明弹与低致命致盲武器双重职能。"
	},
	{
		"id": "mw_ode_taikoblaster",
		"name": "Taikoblaster",
		"zh_name": "太鼓爆裂炮",
		"mount": "Main",
		"type": "CQB",
		"source": "AZAI",
		"license": "Terpsichore",
		"license_id": "mf_ode_terpsichore",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"range": [
			{
				"type": "Line",
				"val": 5
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d6"
			}
		],
		"effect": "被卷入该区域的友方角色不会受到伤害或本武器的命中时效果，而是改为可清除 2 热度。此效果对每个目标每轮仅能触发一次。",
		"on_hit": "目标必须通过一次系统豁免，否则进入入迷（Entranced）状态，持续至其下回合结束。",
		"description": "太鼓系列声子激发等离子体武器利用一团相干振动的等离子云，既能对目标造成毁灭性侵蚀，又能即便在真空中也输出清脆澄澈的音效。"
	},
	{
		"id": "mw_ode_pep_nexus",
		"name": "PEP Nexus",
		"zh_name": "PEP 巢房",
		"mount": "Auxiliary",
		"type": "Nexus",
		"source": "AZAI",
		"license": "Terpsichore",
		"license_id": "mf_ode_terpsichore",
		"license_level": 2,
		"range": [
			{
				"type": "Range",
				"val": 6
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "2"
			}
		],
		"on_hit": "目标必须通过一次系统豁免，否则其豁免目标降低 1 + 你的毅力，持续至其下回合结束。此效果对每个目标每轮仅能触发一次。",
		"description": "飞天财阀凭借声子激发等离子体扬声器技术专利，以及一系列集摄像、环绕立体声与反人员作战于一体的紧凑型无人机产品线，赚得了一笔不菲的财富。"
	},
	{
		"id": "mw_ode_taikobeamer_lament",
		"name": "Taikobeamer \"LAMENT\"",
		"zh_name": "太鼓光束炮“哀歌”",
		"mount": "Auxiliary",
		"type": "Launcher",
		"source": "AZAI",
		"license": "Melpomene",
		"license_id": "mf_ode_melpomene",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_knockback",
				"val": 2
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
				"val": "1"
			}
		],
		"description": "太鼓光束炮系列武器同时提供步兵级与机甲级版本，专为释放高功率声子震荡冲击而调校。"
	},
	{
		"id": "mw_ode_taikoboxer_banjo",
		"name": "Taikoboxer \"BANJO\"",
		"zh_name": "太鼓拳手“班卓琴”",
		"mount": "Auxiliary",
		"type": "Cannon",
		"source": "AZAI",
		"license": "Thalia",
		"license_id": "mf_ode_thalia",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 5
			},
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d3+1"
			}
		],
		"effect": "每轮一次，你可以承受 2 热度，在一次权宜攻击中一并使用本武器发动攻击。以此方式攻击时，本武器不受交战惩罚。<br>当你通过守望或作为权宜攻击的一部分使用本武器发动攻击时，本武器获得以下效果：<br>命中时：你的目标必须通过一次系统豁免，否则进入入迷（Entranced）状态，持续至其下回合结束。",
		"description": "初代“班卓琴（BANJO）”武器系统原本的定位更接近紧凑型一体化声波/烟火装置。但当公司发现驾驶员们纷纷拿它当炫酷的随身暗器使唤时，便索性顺水推舟了。"
	},
	{
		"id": "mw_ode_taikobiter_plasma_oscillator",
		"name": "Taikobiter Plasma Oscillator",
		"zh_name": "太鼓噬咬者等离子振荡器",
		"mount": "Main",
		"type": "Cannon",
		"source": "AZAI",
		"license": "Thalia",
		"license_id": "mf_ode_thalia",
		"license_level": 3,
		"sp": 1,
		"tags": [
			{
				"id": "tg_ode_rhythm"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 8
			},
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d3+1"
			}
		],
		"effect": "本武器的射程降低等同于节拍骰当前点数的数值，同时获得等量的额外爆炸伤害。当节拍骰为 3 或更高时，本武器还获得“热度 2（自身）”标签。",
		"on_hit": "在本次攻击结算后，你可以作为一个自由动作执行强化。",
		"description": "“我接受警长一职，以及随之而来的全部职责。现在，是时候立规矩了。”"
	}
];

const systems = [
	{
		"id": "ms_ode_dirty_dncr_charges",
		"name": "\"DIRTY\" DNCR Charges",
		"zh_name": "“脏舞”DNCR 装药",
		"source": "AZAI",
		"license": "Clio",
		"license_id": "mf_ode_clio",
		"license_level": 1,
		"type": "Deployable",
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
		"effect": "你可以消耗本系统的 1 次充能，触发以下效果之一：<br><b>DNCR 榴弹</b>（榴弹）：`射程 5 · 溅射 1`<br>溅射范围内的所有角色必须通过系统豁免，否则陷入入迷（Entranced）状态直至其下个回合结束，并朝你选择的方向移动 3 格。此移动无视交战与反应。<br><b>DNCR 地雷</b>（地雷）：`爆发 1`<br>爆发范围内的所有角色必须通过系统豁免，否则陷入入迷（Entranced）状态直至其下个回合结束，并朝你选择的方向移动至多等同于其速度的格数。此移动无视交战，但不无视反应。",
		"deployables": [
			{
				"name": "DNCR 地雷",
				"type": "Mine",
				"detail": "爆发范围内的所有角色必须通过系统豁免，否则陷入入迷（Entranced）状态直至其下个回合结束，并朝你选择的方向移动至多等同于其速度的格数。此移动无视交战，但不无视反应。"
			}
		],
		"description": "这套更具侵略性的改型源自飞天财阀忒耳普西科瑞（TERPSICHORE）骨架同样搭载的数字联网协同重定位（Digitally Networked Cooperative Repositioning）系统，会向目标灌输短暂却压倒性的方向错乱与轻飘飘的昏沉感。"
	},
	{
		"id": "ms_ode_a_mood_effector",
		"name": "A* Mood Effector",
		"zh_name": "A* 情绪效应器",
		"source": "AZAI",
		"license": "Clio",
		"license_id": "mf_ode_clio",
		"license_level": 2,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得“近在咫尺，远在天涯（So Near and Yet So Far）”反应。",
		"actions": [
			{
				"name": "近在咫尺，远在天涯",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "一名敌方角色在你任意一把武器的威胁范围内结束了一次移动。",
				"detail": "目标陷入缓慢状态，且必须通过系统豁免，否则陷入入迷（Entranced）状态。这两项效果均持续至其下个回合结束。"
			}
		],
		"description": "“Tus tacones golpean la tierra impulsan a los efectores, y hacen que la multitud no pueda apartar los ojos de ti; solo te dan ganas de bailar más fuerte, ¿no?”\n[你的鞋跟叩击大地，驱动着效应器，令全场观众的目光再也无法从你身上移开；这岂不更让人想要愈发炽烈地起舞么？]"
	},
	{
		"id": "ms_ode_elvis_class_nhp",
		"name": "ELVIS-Class NHP",
		"zh_name": "埃尔维斯级 NHP",
		"source": "AZAI",
		"license": "Clio",
		"license_id": "mf_ode_clio",
		"license_level": 3,
		"type": "AI",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_ai"
			}
		],
		"effect": "获得 AI 属性以及“心神动摇（All Shook Up）”快速科技动作。",
		"actions": [
			{
				"name": "心神动摇",
				"activation": "Quick Tech",
				"detail": "处于你机甲视线与感应范围内的每一名敌人必须通过系统豁免，否则其豁免目标减半，持续至你的下个回合结束。"
			}
		],
		"description": "作为与哈里逊兵工厂（HA）达成的一项成功 NHP 知识共享协定的结晶，埃尔维斯（ELVIS）级 NHP 展现出超乎常人的大胆、充沛活力与人格魅力。它那浮夸张扬、极尽华丽的优雅身姿与歌喉固然流于表面，但埃尔维斯克隆体在精准操控情绪效应器技术方面却表现出非凡的天赋。\n满功率运转的情绪效应器会产生显著的视觉伪影与明显的幻觉；受试者往往将装有发射器的物体形容为“闪耀夺目”、“摄人心魄”或“令人难以移开视线”。"
	},
	{
		"id": "ms_ode_cupid_draw_back_your_bow",
		"name": "Cupid, Draw Back Your Bow",
		"zh_name": "丘比特，拉开你的弓",
		"source": "AZAI",
		"license": "Erato",
		"license_id": "mf_ode_erato",
		"license_level": 1,
		"type": "Tech",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下入侵选项：",
		"actions": [
			{
				"name": "一见倾心",
				"activation": "Invade",
				"detail": "命中时，在你感应范围内选择一名友方角色。目标直至其下个回合结束前都无法主动使用武器攻击该被选中的盟友。若目标处于入迷（Entranced）状态，则直至其下个回合结束前它同样无法主动使用武器攻击你。触发式伤害（例如地雷）以及包含除你之外至少一名其他角色的作用范围效果不受本系统影响。每名角色每场景只能成为本系统的目标一次。"
			}
		],
		"description": "埃拉托所运用的骇入与情绪效应器算法，在形式与功能上都无可否认地与荷鲁斯（HORUS）礼仪代码极为相似，令联盟分析员深感警觉。"
	},
	{
		"id": "ms_ode_let_me_love_you",
		"name": "Let Me Love You",
		"zh_name": "让我爱你",
		"source": "AZAI",
		"license": "Erato",
		"license_id": "mf_ode_erato",
		"license_level": 2,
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
				"name": "随我而来",
				"activation": "Invade",
				"detail": "你的目标沿最短可行路径径直朝你移动其最大速度的格数。此移动为非自主移动，但仍照常触发反应与交战，且不计作击退、推离或拉近。若目标在邻接你的位置结束此次移动，则其陷入伏卧状态。"
			},
			{
				"name": "我心之女皇",
				"activation": "Invade",
				"frequency": "1/scene",
				"detail": "直至你的下个回合开始前，你的目标将处于其感应范围之外的你的盟友视作匿迹，并将处于其感应范围之内的你的盟友视作隐形。在此期间，目标无视你身上的匿迹与隐形状态。此入侵选项每场景只能使用一次。"
			}
		],
		"description": "埃拉托所采用的许多电子战系统在功能上几乎与其“公开版本”毫无二致，只是安全容差被大幅削减，且调校得激进得多。"
	},
	{
		"id": "ms_ode_diana_class_nhp",
		"name": "DIANA-Class NHP",
		"zh_name": "戴安娜级 NHP",
		"source": "AZAI",
		"license": "Erato",
		"license_id": "mf_ode_erato",
		"license_level": 3,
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
				"id": "tg_limited",
				"val": 1
			}
		],
		"effect": "获得 AI 属性以及“热浪（Heat Wave）”协定。",
		"actions": [
			{
				"name": "热浪",
				"activation": "Protocol",
				"detail": "选择你感应范围内的一名角色。其陷入入迷（Entranced）状态，持续至本场景结束。此状况无法被清除。"
			}
		],
		"description": "“Como una ola de calor\nArdiendo en mi corazón\nNo puedo evitar llorar\nMe está desgarrando”\n“宛如一阵热浪\n在我心头炽燃\n我难以抑制泪水\n它正将我撕碎”\n——古老谚语\n关于埃拉托，目前确凿无误的事实仅有两点：其一，它们高度依赖某种 NHP；其二，该 NHP 与飞天财阀所部署的任何其他 NHP 都截然不同。"
	},
	{
		"id": "ms_ode_love_shack",
		"name": "Love Shack",
		"zh_name": "爱之小屋",
		"source": "AZAI",
		"license": "Erato",
		"license_id": "mf_ode_erato",
		"license_level": 3,
		"type": "Deployable",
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
				"id": "tg_deployable"
			}
		],
		"effect": "消耗本系统的 1 次充能，在你感应范围内的一个空格中部署一座爱之小屋。",
		"deployables": [
			{
				"name": "爱之小屋",
				"type": "Deployable",
				"size": 3,
				"hp": 15,
				"evasion": 5,
				"detail": "角色可以随意进出此可展开物。在此区域内开始回合、或在其回合中首次进入此区域的敌对角色陷入入迷（Entranced）状态，直至其下个回合开始。至少部分处于此区域内的你及友方角色获得软性掩护。所有至少部分处于此区域内的角色均无法以敌对能力或攻击将同样部分处于此区域内的其他角色选为目标。爱之小屋持续至场景结束或被摧毁为止，且不阻挡视线。"
			}
		],
		"description": "“爱之小屋”装置的确切本质一直是众说纷纭的争议焦点：它那诡异的“墨黑”视觉特征既可能源自超因果现象，也可能是某种纳米科技的产物，而其本体脆弱得近乎虚无。比任何特征都更鲜明的是，战场上骤然涌现出旋转翻涌的、不可能存在的漆黑球体，这已成为埃拉托平台现身的标志。"
	},
	{
		"id": "ms_ode_breath_compensators",
		"name": "BREATh Compensators",
		"zh_name": "BREATh 补偿器",
		"source": "AZAI",
		"license": "Calliope",
		"license_id": "mf_ode_calliope",
		"license_level": 1,
		"type": "System",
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
		"effect": "每轮一次，在你的回合中且你正受到某项状况影响时，你可以消耗本系统的 1 次充能，如同你未受到任何非自身施加的状况影响一般执行一个快速动作，即使你的机甲原本会因此无法执行动作。",
		"description": "飞天财阀的机甲经常需要长时间维持高强度演出，卡利俄佩也不例外。生物反应堆能量与热力补偿器（Bio-Reactor Energy and Thermal Compensator）是一套半有机损害控制系统，即便身处极端恶劣的环境中也能维持骨架稳定，不过需要驾驶员对其进行精细管控。"
	},
	{
		"id": "ms_ode_ode_to_victory",
		"name": "Ode to Victory",
		"zh_name": "胜利颂歌",
		"source": "AZAI",
		"license": "Calliope",
		"license_id": "mf_ode_calliope",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "每轮一次，当你摧毁一名敌人或一块地形时，你可以承受 1 点热度，迫使所有邻接该被摧毁地形的敌人通过机体豁免，否则受到 1 点燃烧并陷入入迷（Entranced）状态，直至其下个回合结束。",
		"description": "“怎么，头一回开‘卡莉’？是啊，它们就是爱把东西震得稀巴烂，别光顾着盯着爆炸发呆就行。”"
	},
	{
		"id": "ms_ode_gwar_class_nhp",
		"name": "GWAR-Class NHP",
		"zh_name": "GWAR 级 NHP",
		"source": "AZAI",
		"license": "Calliope",
		"license_id": "mf_ode_calliope",
		"license_level": 3,
		"type": "AI",
		"sp": 4,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_heat_self",
				"val": 2
			}
		],
		"effect": "你的机甲获得 AI 标签以及“碎骨电音毁灭者（BONESNAPPING TECHNO-DESTRUCTOR）”完整动作。",
		"actions": [
			{
				"name": "碎骨电音毁灭者",
				"activation": "Full",
				"frequency": "1/scene",
				"detail": "消耗 1 次充能并承受 2 点热度，在视线与射程 15 内的地面上选择一处溅射 2 大小的区域；所有角色都会知晓该区域已被选中。在下个轮次结束时，该区域会骤然剧烈地充斥电离等离子体。区域内的所有地形、可展开物与软性掩护都会瞬间被摧毁，受影响区域内的所有角色受到 6 点燃烧，并必须进行工程豁免，失败则陷入暴露状态。"
			}
		],
		"description": "GWAR 几乎是一种难堪大用的 NHP 模型，主要归咎于其拙劣的社交能力，以及似乎无法克制的、想要冒犯、侮辱或以各种方式激怒每个所遇之人的冲动。然而出于尚不明晰的原因，它们对管控卡利俄佩反应堆那惊人的多任务处理需求有着与生俱来的天赋；而且一旦被激怒，它们展现出的舞台表现力与华丽风采丝毫不逊于财阀旗下的其他 NHP。"
	},
	{
		"id": "ms_ode_vangelis_tightbeam_overrides",
		"name": "Vangelis Tightbeam Overrides",
		"zh_name": "范吉利斯紧束覆写",
		"source": "AZAI",
		"license": "Urania",
		"license_id": "mf_ode_urania",
		"license_level": 1,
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
				"name": "爆能音梁",
				"activation": "Invade",
				"detail": "直到目标下回合结束前，其无法对除你机甲以外的邻接角色建立视线，且对你与你的友方而言视为硬性掩护。"
			},
			{
				"name": "特雷门之声",
				"activation": "Invade",
				"detail": "在目标下回合结束前，其首次受到能量伤害时必须通过一次工程豁免，否则承受等同于所受能量伤害数值的热度，最高不超过 3 热度。"
			}
		],
		"description": "“我们确定他们装了可供黑入的激光接收器吗？”\n“不知道，但我知道贝斯会先‘嘣嘣、嘣嗡叭嗒叭嗒’地响起来，接着电竖琴就‘哔——嗷哔——嗷、哇——嗡——嘟哒嘟哒嘀’地切进来，然后咱们再上大型阵列，直接‘呲——嗷——咔嚓——轰隆——！’”"
	},
	{
		"id": "ms_ode_synchrotron_pyrotechnics",
		"name": "Synchrotron Pyrotechnics",
		"zh_name": "同步辐射烟火",
		"source": "AZAI",
		"license": "Urania",
		"license_id": "mf_ode_urania",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得“强光致盲（Blinded by the Light）”反应。",
		"actions": [
			{
				"name": "强光致盲",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你的机甲获得锁定状况。",
				"detail": "若你处于匿迹状态，你立即失去匿迹。距离你最近的敌人必须通过一次系统豁免，否则直到其下回合结束前只能对你的机甲建立视线。射程 50 且视线内的每名带有生物标签的角色受到 1 点能量伤害，并立即知晓你的位置。"
			}
		],
		"description": "早期型号的乌拉尼亚曾卷入一场旷日持久的虚假广告诉讼，原告指控其激光系统并不像宣传的那样“比太阳更明亮”。经过 AZAI 工程师数年的攻坚，新一代同步辐射光源应运而生，随之配上的是一句绝对经得起核实的广告语：“在 120 公里及以内距离上，比 85% 的常见恒星更加明亮。”"
	},
	{
		"id": "ms_ode_shielded_by_the_art_of_noise",
		"name": "Shielded by the Art of Noise",
		"zh_name": "噪音艺术之盾",
		"source": "AZAI",
		"license": "Urania",
		"license_id": "mf_ode_urania",
		"license_level": 2,
		"type": "Shield",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ode_rhythm"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_heat_self",
				"val": 3
			}
		],
		"effect": "选择视线与感应范围内的一名目标。直到其下回合结束前，该目标相对于自身爆发 2 范围内的所有敌人均视为处于硬性掩护中。当节拍骰变为 1 时（战斗第一轮除外），你可以将其作为反应使用，且此时不产生热度代价。",
		"actions": [
			{
				"name": "噪音艺术之盾",
				"activation": "Quick",
				"frequency": "1/round",
				"trigger": "你的节拍骰变为 1，且当前并非战斗的第一轮。",
				"detail": "你可以执行“噪音艺术之盾”快速动作，且无需支付相关的热度代价。"
			}
		],
		"description": "“没错，要是他们开始放《灾变末日大爆炸》的前奏，哥们你最好离音箱稍微退远点。等那个重音爆点砸下来的时候……哇哦！”"
	},
	{
		"id": "ms_ode_active_dazzle_camouflage",
		"name": "Active Dazzle Camouflage",
		"zh_name": "主动炫目迷彩",
		"source": "AZAI",
		"license": "Urania",
		"license_id": "mf_ode_urania",
		"license_level": 3,
		"type": "Shield",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "当你使用本系统时，你机甲视线与射程 10 内的所有敌人必须通过一次系统豁免，否则直到其下回合结束前，将除你以外的所有角色均视为处于隐形状态。",
		"description": "“我闭着眼睛都还能看得见它！”"
	},
	{
		"id": "ms_ode_jarre_class_nhp",
		"name": "JARRE-Class NHP",
		"zh_name": "雅尔级 NHP",
		"source": "AZAI",
		"license": "Urania",
		"license_id": "mf_ode_urania",
		"license_level": 3,
		"type": "AI",
		"sp": 3,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 2
			},
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_ode_rhythm"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "你的机甲获得 AI 特征，且每轮可执行一次“磁场之歌（Chants Magnétiques）”快速科技选项。",
		"actions": [
			{
				"name": "磁场之歌",
				"activation": "Quick Tech",
				"frequency": "1/round",
				"detail": "选择视线与感应范围内至多等同于节拍骰当前点数数量的敌人，这些目标必须通过一次工程豁免，否则受到等同于你毅力的 AP 能量伤害。",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				]
			}
		],
		"description": "雅尔（JARRE）级 NHP 诞生于 GWAR 级更具暴力倾向的特质与午夜（MIDNIGHT）级心理操纵能力的融合。尽管它们在脱离战场或演唱会舞台时显得冷静沉着、谋划周密，但一旦置身激战正酣的瞬间，便会爆发出令人骇然的凶狠攻势。\n“氧气计划（Project OXYGÈNE）”将情绪效应器系统推向了极限，造就了一种足以改变大脑化学状态的力场——只要调校得当，其强度足以直接诱发致命的动脉瘤与颅内出血。"
	},
	{
		"id": "ms_ode_osu_stack",
		"name": "OSU Stack",
		"zh_name": "OSU 共鸣堆栈",
		"source": "AZAI",
		"license": "Terpsichore",
		"license_id": "mf_ode_terpsichore",
		"license_level": 1,
		"type": "Drone",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 6
			},
			{
				"id": "tg_ode_rhythm"
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "消耗 1 次充能，在视线与感应范围内的一个空格中部署一台 OSU 共鸣堆栈，生成一片爆发 1 的区域。每回合一次，当你移动穿过该区域时，除常规移动外你可额外移动 3 格。<br>当节拍骰为奇数时，在 OSU 共鸣堆栈作用范围内移动或开始回合的敌人必须通过一次系统豁免，否则进入入迷（Entranced）状态，持续至其下回合结束。在该爆发范围内开始回合或启动任意类型移动的友方获得 1 点可叠加的护盾，每回合上限 3 点。<br>当节拍骰为偶数时，在 OSU 共鸣堆栈作用范围内移动或开始回合的敌人承受 1 热度，并将该作用范围视为困难地形。在该区域内移动或开始回合的友方，直到其回合结束前，所有攻击造成 +1 额外爆炸伤害。",
		"deployables": [
			{
				"name": "OSU 共鸣堆栈",
				"type": "Drone",
				"activation": "Quick",
				"size": 0.5,
				"hp": 1,
				"evasion": 12,
				"edef": 12,
				"detail": "生成一片爆发 1 的作用区域，随节拍骰奇偶提供上述移动增益、入迷控制、护盾、热度、困难地形与额外爆炸伤害效果。"
			}
		],
		"description": "机载共鸣单元（Onboard Sympathetic Unit）堆栈既是坚固耐用的扩音投射系统，也是情绪效应器。它们可从机甲骨架中迅速弃机而出，在几乎任何环境下搭建起高保真音响系统；而其以超因果方式影响人类脑部化学反应的能力，确保了它们无论部署于何处，都能瞬间成为全场狂欢的中心。"
	},
	{
		"id": "ms_ode_pompom_relays",
		"name": "Pompom Relays",
		"zh_name": "花球中继器",
		"source": "AZAI",
		"license": "Terpsichore",
		"license_id": "mf_ode_terpsichore",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ode_rhythm"
			}
		],
		"effect": "当节拍骰为奇数时，你可以承受 2 热度，作为一个协定执行强化。当节拍骰为偶数时，被你强化的目标获得 4 点护盾。",
		"description": "“——踢腿、迈步、一哒二哒、转身、退步、撒出箔条、抬起武器、再来——”"
	},
	{
		"id": "ms_ode_master_of_ceremonies",
		"name": "Master of Ceremonies",
		"zh_name": "全场司仪",
		"source": "AZAI",
		"license": "Terpsichore",
		"license_id": "mf_ode_terpsichore",
		"license_level": 3,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ode_rhythm"
			}
		],
		"effect": "当节拍骰为奇数时，你机甲的豁免目标提高 3。当节拍骰为偶数时，你可以消耗一个完整动作，使爆发 2 范围内的每台友方机甲获得等同于 1 + 你毅力的护盾。",
		"description": "“集中精神，各位，集中精神！我们既要办好这场演唱会，还得把一支卡拉金突击枪骑小队引开呢！”"
	},
	{
		"id": "ms_ode_meatloaf_class_nhp",
		"name": "MEATLOAF-Class NHP",
		"zh_name": "肉块级 NHP",
		"source": "AZAI",
		"license": "Terpsichore",
		"license_id": "mf_ode_terpsichore",
		"license_level": 3,
		"type": "AI",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_ode_rhythm"
			}
		],
		"effect": "你的机甲获得 AI 标签以及“哈利路亚，佑我灵魂（Hallelujah, Bless My Soul）”反应。",
		"actions": [
			{
				"name": "哈利路亚，佑我灵魂",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "一名敌人对你机甲射程 5 内的一名友方成功发动了一次远程或近战攻击。",
				"detail": "若节拍骰为奇数，在结算该攻击后，成为目标的友方可向任意方向移动至多 2 格。此移动忽略固定状态、困难地形与交战，且不会引发反应。<br>若节拍骰为偶数，在结算该攻击后，该敌人必须通过一次系统豁免，否则进入入迷（Entranced）状态，持续至其下回合结束。"
			}
		],
		"description": "尽管性情古怪，历史悠久的肉块（MEATLOAF）级 NHP 至今仍是飞天财阀在音乐巡演界最受欢迎的产品之一。作为 NHP 而言，它拥有非同寻常的音乐才智，同时还是一位绰绰有余的舞台总监，其热衷戏剧张力与自带舞台魅力的做派深受众多演艺驾驶员的青睐。"
	},
	{
		"id": "ms_ode_heart_tap",
		"name": "Heart Tap",
		"zh_name": "心弦探听",
		"source": "AZAI",
		"license": "Melpomene",
		"license_id": "mf_ode_melpomene",
		"license_level": 1,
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
				"name": "泪幕",
				"activation": "Invade",
				"detail": "直到你的目标下回合结束前，其无法对与你或你的可展开物邻接的目标建立视线。"
			},
			{
				"name": "萦绕挽歌",
				"activation": "Invade",
				"detail": "你的目标进入缓慢状态，持续至其下回合结束，且必须通过一次系统豁免，否则同时进入入迷（Entranced）状态，持续至其下回合结束。"
			}
		],
		"description": "情绪效应器、潜意识触发模因与直接电子战攻击构成的三重威胁，是一种极具威力的心理战组合。"
	},
	{
		"id": "ms_ode_wall_of_rain",
		"name": "Wall of Rain",
		"zh_name": "雨幕之墙",
		"source": "AZAI",
		"license": "Melpomene",
		"license_id": "mf_ode_melpomene",
		"license_level": 1,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_ode_rhythm"
			}
		],
		"effect": "当节拍骰为奇数时，你可以作为一个快速动作消耗本系统的 1 次充能，在感应范围内三个彼此邻接的空格中放置三个大小 1 的可展开物，向其中充斥不可穿透的等离子场。这些可展开物没有 HP 且无法被选为目标，但会阻挡视线且无法通过标准移动穿过（但可从上方飞越或传送穿过）。本动作可在同一回合内执行多次，但自第二次起每次执行都会使你获得 1 热度。<br>当节拍骰为偶数时，这些可展开物将在你回合结束时剧烈引爆，产生爆发 1 的爆炸。被卷入该区域的敌人必须通过一次系统豁免，否则受到 1d6 能量伤害并进入入迷（Entranced）状态，持续至其下回合结束。每名敌人每回合仅会受一次引爆影响。位于引爆作用范围内的友方不会受到伤害，而是会被等离子云团笼罩，遮蔽其位置并使其获得软性掩护，持续至其下回合结束。",
		"deployables": [
			{
				"name": "雨幕之墙",
				"type": "Deployable",
				"activation": "Quick",
				"size": 1,
				"detail": "放置三面大小 1 的雨幕墙（节拍骰 1–2 为软性掩护、3–4 为硬性掩护、5–6 阻挡视线且不可穿透），不可摧毁，存在至场景结束。"
			}
		],
		"description": "从理论上讲，声子激发等离子体可以塑造成固态的离散结构。飞天财阀曾耗费数年试图制造能够保持凝聚成型的 PEP 结构，但最终放弃了该项目，转而认定直接利用这些本质上极易溃散之形态的战术潜力要更为实用。"
	},
	{
		"id": "ms_ode_cathartic_link",
		"name": "Cathartic Link",
		"zh_name": "宣泄链路",
		"source": "AZAI",
		"license": "Melpomene",
		"license_id": "mf_ode_melpomene",
		"license_level": 2,
		"type": "Tech",
		"sp": 2,
		"effect": "作为一个快速动作，你可以迫使感应范围内的一名敌人进行一次系统豁免。若其失败，该目标获得与你或你机甲爆发 3 范围内一名友方当前所承受相同的负面状况。你处于受扰状态时仍可使用本系统，但如此做会使你获得 4 热度。在每个场景中，你对每名角色最多只能用本系统施加一次暴露或受扰状态。你无法使用本系统使敌人陷入晕眩状态。",
		"description": "在演出用途中，宣泄链路系统用于将表演者的情绪广播给观众。而在实战用途中，该链路会收集、放大并聚焦驾驶员的负面情绪，随后试图将其强行注入敌人的心智。"
	},
	{
		"id": "ms_ode_tower_of_song",
		"name": "Tower of Song",
		"zh_name": "歌之高塔",
		"source": "AZAI",
		"license": "Melpomene",
		"license_id": "mf_ode_melpomene",
		"license_level": 3,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_ode_rhythm"
			}
		],
		"effect": "当节拍骰为偶数时，你可以作为一个完整动作，在感应范围内以激发等离子体填满一处大小 3 的区域。该区域视为一个大小 3 的可展开物，但无法被摧毁或选为目标。被困于该区域内的敌人必须通过一次承受 +1 难度的系统豁免才能离开该区域；豁免失败不会消耗任何移动力，但在该区域消散之前其只能在该区域内移动。<br>只要敌人身处该区域内，其所有远程与近战攻击造成的伤害减半，且被其入侵的目标所承受的热度仅为通常因入侵而承受热度的一半。每当你处于节拍骰为奇数的回合结束时，该等离子体会发生引爆，区域内所有敌人承受等同于 1 + 你毅力的热度。",
		"deployables": [
			{
				"name": "歌之高塔",
				"type": "Deployable",
				"activation": "Full Tech",
				"size": 3,
				"detail": "大小 3 不可摧毁悬浮可展开物；使射程（节拍骰×2）内友方无视非自身缓慢/固定/受损/暴露，敌对受入迷豁免检定压制。"
			}
		],
		"description": "大多数驾驶墨尔波墨涅的表演者对烟火特效或宏大浮夸的舞台演出并无太大兴趣；不过，这款骨架仍预留了充足的余量，在需要时足以输出可观的声子激发等离子场。"
	},
	{
		"id": "ms_ode_midnight_class_nhp",
		"name": "MIDNIGHT-Class NHP",
		"zh_name": "午夜级 NHP",
		"source": "AZAI",
		"license": "Melpomene",
		"license_id": "mf_ode_melpomene",
		"license_level": 3,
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
		"effect": "获得 AI 特征以及“物哀（Mono no Aware）”反应。",
		"actions": [
			{
				"name": "物哀",
				"activation": "Reaction",
				"frequency": "2/round",
				"trigger": "感应范围内的一名友方因敌方攻击或系统而获得一项或多项负面状况。",
				"detail": "经该友方同意，其可改为进入入迷（Entranced）状态，持续至其下回合结束。若该友方原本将获得暴露状态而你使用了此反应，则该友方不会免除暴露状态，但该暴露状态将在其下回合结束时自动清除。"
			}
		],
		"description": "午夜（MIDNIGHT）级 NHP 通常被形容为极其出色的倾听者，它们具备一种近乎操纵人心的能力，能让人产生信任感与倾诉欲。在实战定位中，它们能够为敌人构建出细节清晰得令人毛骨悚然的心理侧写。"
	},
	{
		"id": "ms_ode_brave_little_soldier",
		"name": "Brave Little Soldier",
		"zh_name": "勇敢小兵",
		"source": "AZAI",
		"license": "Thalia",
		"license_id": "mf_ode_thalia",
		"license_level": 1,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "每轮一次，当你强化一名友方时，该友方可清除受损、缓慢或入迷（Entranced）状态。",
		"description": "“那些当官儿的最让我看不惯的，就是老想管着大伙儿能弹什么曲子。要我说，咱要是都能一块儿唱上一两首歌，大伙儿兴许都能痛快不少，你说是不？”"
	},
	{
		"id": "ms_ode_put_the_hammer_down",
		"name": "Put the Hammer Down",
		"zh_name": "砸下重锤",
		"source": "AZAI",
		"license": "Thalia",
		"license_id": "mf_ode_thalia",
		"license_level": 2,
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "你的权宜攻击获得杀绝标签以及以下效果：<br>命中时：你的目标进入入迷（Entranced）状态，持续至其下回合结束。若你的目标已处于入迷状态，则其受到 +1d3 额外爆炸伤害并清除入迷状态。",
		"description": "“听着小子，我本不想跟你动手的。但要是真打起来，我敢跟你打赌——将来会有人把今儿这事写成歌谣传唱。而歌里的主角可不会是你。”"
	},
	{
		"id": "ms_ode_acoustic_reinforcement",
		"name": "Acoustic Reinforcement",
		"zh_name": "声学增幅",
		"source": "AZAI",
		"license": "Thalia",
		"license_id": "mf_ode_thalia",
		"license_level": 2,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下强化选项。你可以在执行强化动作时使用这些选项替代默认选项。与标准强化相同，其效果持续至目标下回合结束。",
		"actions": [
			{
				"name": "站住交钱",
				"activation": "Quick Tech",
				"detail": "你的目标在下一次检定或豁免中获得 +1 准度，且其下一次攻击获得 +1d3 额外伤害。"
			},
			{
				"name": "赌徒",
				"activation": "Quick Tech",
				"detail": "你的目标在下一次检定或豁免中获得 +1 准度，且可在其下回合作为一个快速动作执行脱离。"
			}
		],
		"description": "塔利亚较具特色的系统之一是一套机器学习“声学增幅器”，它能被动吸收当地的音乐风格与曲调，随后自动调整驾驶员的调音与配器，以更契合本土风俗与审美。"
	},
	{
		"id": "ms_ode_frankie_class_nhp",
		"name": "FRANKIE-Class NHP",
		"zh_name": "弗兰基级 NHP",
		"source": "AZAI",
		"license": "Thalia",
		"license_id": "mf_ode_thalia",
		"license_level": 3,
		"type": "AI",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 1
			},
			{
				"id": "tg_ai"
			}
		],
		"effect": "你的机甲获得 AI 标签。你可以消耗 1 次充能以使用“幸运老太阳（Lucky Old Sun）”协定。",
		"actions": [
			{
				"name": "幸运老太阳",
				"activation": "Protocol",
				"detail": "直到你下回合开始前，被你以远程或近战攻击命中的敌人获得一枚“麻烦标记（Trouble Mark）”。你的友方针对带有麻烦标记的角色发动的所有攻击均不受掩护惩罚，并忽略抗性。麻烦标记会在你下回合开始时清除。"
			}
		],
		"description": "飞天财阀在法务领域的诸多胜利，很大程度上都归功于弗兰基（FRANKIE）级 NHP 的出色表现，其中不少甚至在公司层级中身居高位。这些 NHP 极其合群、迷人且擅长迎合他人；它们作为艺人的水准只能算平平无奇，却格外精通给人留下绝佳的第一印象。在弗兰基（FRANKIE）身边，敌人往往会在不知不觉间化敌为友。"
	}
];

const mods = [];

module.exports = { frames, weapons, systems, mods };

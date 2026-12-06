"use strict";

// 《第六之声》（The Sixth Voice 中文版）第一部分：四大巨头 8 部完整牌照骨架与 48 件牌照装备（+1 件核心内建武器）。

const PACK = "第六之声";
const BOOK_ID = "sixth_voice";

const frames = [
	{
		"id": "mf_sv_fitzgerald",
		"name": "Fitzgerald",
		"zh_name": "菲茨杰拉德",
		"source": "IPS-N",
		"mechtype": [
			"Artillery",
			"Striker"
		],
		"pdf_page": 4,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 6,
			"evasion": 10,
			"edef": 6,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": -2,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main"
		],
		"traits": [
			{
				"name": "打孔机",
				"description": "菲茨杰拉德使用大炮武器进行攻击时可以无视视线。以此方式被攻击的目标拥有软性掩护。"
			},
			{
				"name": "统统放倒",
				"description": "每轮 1 次，当菲茨杰拉德使用大炮对一名角色造成会心一击时，该角色必须进行一次机体豁免，否则进入伏卧状态。"
			},
			{
				"name": "爆破火药",
				"description": "每轮 1 次，当菲茨杰拉德使用线形武器成功命中一次远程攻击时，其可对该线形范围内命中的下一名角色造成 +1 额外伤害，随连续命中递增，最高 +3。"
			},
			{
				"name": "劣质计算机",
				"description": "菲茨杰拉德在所有系统豁免与检定上承受 +1 难度。",
				"bonuses": [
					{
						"id": "systems",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "舷侧齐射",
			"description": "让他们见鬼去吧。",
			"active_name": "多加黑火药",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，奇异大炮（BIZARRE CANNON）获得以下武器配置：<br>重型大炮，AP，热度 1（自身）<br>[线形 15] [2d6 动能 + 1d6 爆炸伤害]",
			"integrated": [
				"mw_sv_bizarre_cannon"
			]
		},
		"description": "<p>“有些制造商总爱问些蠢问题，比如‘这台机体在底盘结构完整性遭到永久损坏前能承受多少热度？’或者‘我们该如何让入侵代码妥善避开巫蛾级机甲的反制措施？’管他们去死，我们问的才是真问题，比如‘一个人身上到底能挂几门炮？’还有‘得多重的钨球、以多高的初速射出去，才能一炮串死十个人？’然后我们拿着这些答案，把它们做成大炮，往原型机上一拍，嘭！搞定收工。去你的哈里森，吃屎去吧，这才是真正的科学。”</p><p>——摘自被解雇的IPS-N研发人员的回收日志</p><p>菲茨杰拉德并非以某位无畏的海盗、公海上的梦魇，或对抗悬殊强敌的英勇反叛者命名。它以一场悲剧为名——因为在漫长的岁月里，悲剧正是菲茨杰拉德的全部写照。它最初是企业重组与管理不善的牺牲品，在一个又一个研发团队之间辗转流离，而接手它的团队总因种种缘故惨遭解散。最终，它被下放到了最低优先级的开发序列；被派去负责这个项目，几乎等同于被扫地出门。然而，在作为IPS-N的废料堆腐烂数十年后，不可思议的事情发生了：它完工了。时至今日，它依然矗立着，成为辛勤耕耘、在吃力不讨好的苦役中咬牙坚持、只为博取一丝荣耀机会的见证。选择驾驶菲茨杰拉德的人正是这种精神的化身——无论你被打倒过多少次，无论你多频繁地被打成一堆熔渣或炸得粉身碎骨，这些都无关紧要。真正重要的是，你扛着一门几乎和自己一样大的大炮，而他们无处可逃。</p>"
	},
	{
		"id": "mf_sv_hazard",
		"name": "Hazard",
		"zh_name": "危境",
		"source": "IPS-N",
		"mechtype": [
			"Striker",
			"Support"
		],
		"pdf_page": 7,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 10,
			"evasion": 8,
			"edef": 8,
			"heatcap": 5,
			"repcap": 5,
			"sensor_range": 10,
			"tech_attack": -2,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "火力倾泻",
				"description": "危境及其邻接友方机甲所挂载的所有非副武器，其可靠（Reliable）值提高 1/2 毅力。"
			},
			{
				"name": "盾墙",
				"description": "在危境的回合结束时，其可选择一名邻接的友方角色，使其获得等同于 1 + 毅力 的护盾。"
			}
		],
		"core_system": {
			"name": "INT型指挥系统",
			"description": "",
			"active_name": "绝不弃机",
			"activation": "Quick",
			"active_effect": "位于你感应范围内的所有友方角色均可作为一个反应移动至多等于各自速度的距离。在本场景剩余时间内，你与所有邻接友方角色均无法被推动、拉动、击退或进入伏卧状态。",
			"passive_name": "支援火力",
			"passive_effect": "每轮 1 次，当一名邻接友方角色开始其回合时，你可以选择令其进行的首次攻击获得 +1 准度。直至你的下一回合结束前，你进行的下一次攻击承受 +1 难度。"
		},
		"description": "<p>危境是IPS-N的一项实验性尝试，旨在打造一台能在一切可能战况下都以全效运转的机甲。它汲取了从大广播（Broadcasts）中获得的诸多教训，集成了广泛的IPS-N技术：自屏蔽防护、多面复合装甲、冗余供弹系统，以及适用于全战区部署的通用弹药。</p><p>作为一款高度标准化的步兵机甲，许多驾驶员都会按照自己的个性来装饰危境。IPS-N对此颇为鼓励，因此常能见到经过深度改装的危境机体，飘扬着你能想象到的任何国家、星球或团体的旗帜，绘满骄傲与荣光。</p><p>在核心意义上，危境呼应着人类精神中某种不可磨灭的特质。它既不代表高塔中的某位军阀，也不代表王座上的某位君王。危境属于普通士兵——肩并肩、一同迈向战场的人；属于在枪林弹雨与呼啸弹片中迸发的真正勇毅；属于那些一次又一次赢下胜利、用血汗与泪水换取每一英里推进的人；属于那些献出生命、只为让他人能望见地平线上每一个崭新黎明的人。</p><p>危境。</p><p>绝不弃船。</p>"
	},
	{
		"id": "mf_sv_naga",
		"name": "Naga",
		"zh_name": "那伽",
		"source": "HORUS",
		"mechtype": [
			"Striker",
			"Support"
		],
		"pdf_page": 10,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 10,
			"heatcap": 5,
			"repcap": 5,
			"sensor_range": 10,
			"tech_attack": 1,
			"save": 10,
			"speed": 3,
			"sp": 7
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "导线游行",
				"description": "每轮1次，当那伽执行一项科技动作时，其可以立刻移动2格。此移动无视交战且不会引发反应。"
			},
			{
				"name": "高阶瞄准演算",
				"description": "那伽的智慧武器在攻击掷骰结果达到18或以上时即视为会心一击，而非20。"
			},
			{
				"name": "外露反应堆",
				"description": "那伽在工程检定与豁免中承受+1难度。",
				"bonuses": [
					{
						"id": "engineering",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "流光帷幕",
			"description": "",
			"active_name": "降予恶徒之救赎",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，每当感应范围内的一名敌对角色即将失去锁定时，其必须通过一次系统豁免，否则受到1点AP动能伤害并重新进入锁定状态。",
			"passive_name": "肇始白昼之兽的鲜血",
			"passive_effect": "每轮1次，当你或感应范围内的盟友角色消耗锁定时，你可以承受1热度，使其获得1护盾并移动3格。此移动无视交战且不会引发反应。"
		},
		"description": "<p>大广播最初规模甚小——不过是几个不断吐出数字的频段，以及全联网上几个零星吐出诗歌、写到一半的书籍或谜题的站点。随着大广播的势头愈演愈烈，真正的科技蓝图开始涌现，那些最初的产物大多被抛诸脑后、弃如敝履，最终归于遗忘。</p><p>但并非所有人都遗忘了它们。一小撮狂热信徒在被人遗忘的聊天室、文章与服务器那迷宫般的深处，发掘出了一条错综复杂的谜题链。数年来，他们呕心沥血，耗尽心神追逐着那仿佛触手可及却又遥不可及的终极秘辛。起初，他们几乎无一不感到大失所望——在这一切的尽头，不过是又一件硬件罢了，不过是又一台战争机器的制造蓝图。然而，在随后的岁月里，他们发现了一件颇为奇异的事：每一个曾参与破解最后那道谜题的人，无论贡献多么微不足道，全都停止了衰老。</p><p>联盟几乎在第一时间便迅速行动，将尽可能多的参与者送入一连串详尽的检测之中，试图查明这种新近出现的长生现象背后的成因。他们最终发现了某种纳米机械——比以往任何已知型号都更为微小，每一台都由自然碎屑复制转化而成，并被重新编程以维系宿主生机。遗憾的是，它们的制造方式依旧是个谜，只隐藏在那些被发掘出来的造物蓝图深处。</p><p>那伽样式群便由此诞生。凭借驾驭这些新型纳米机械的力量，它已然确立了自身作为多面手选择的地位——既能庇护盟友，又能向那些自以为能逃之夭夭之辈降下毁灭浩劫。</p>"
	},
	{
		"id": "mf_sv_sluagh",
		"name": "Sluagh",
		"zh_name": "斯卢阿",
		"source": "HORUS",
		"mechtype": [
			"Support",
			"Defender"
		],
		"pdf_page": 13,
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
			"save": 10,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "恶灵大军",
				"description": "每当斯卢阿被敌对角色发动的攻击命中时，下一次针对它的攻击承受+1难度。此效果在场景结束时终止。"
			},
			{
				"name": "窃取亡者之魂",
				"description": "每当感应范围内的一名敌对角色被摧毁时，斯卢阿获得等同于毅力的护盾。"
			},
			{
				"name": "不可阻挡之阵",
				"description": "斯卢阿的感应范围增加，增加量等同于其当前的护盾值。"
			}
		],
		"core_system": {
			"name": "亡者大军之嚎",
			"description": "",
			"active_name": "亡者、诅咒者与迷失者之印",
			"activation": "Protocol",
			"active_effect": "一道苍凉漆黑的穹顶将你笼罩，直到本场景结束前产生以下效果：<br>• 你与邻接的盟友角色获得软性掩护。<br>• 每轮3次，当一次攻击未命中你或邻接的盟友角色时，你可以作为反应对攻击者造成等同于你当前护盾值的能量伤害。",
			"passive_name": "星界守卫",
			"passive_effect": "每当邻接的一名盟友角色被敌对角色发动的攻击命中时，其获得+1d6护盾。该护盾在伤害结算前生效。"
		},
		"description": "<p>“我在此处，我的挚爱</p><p>我曾无畏</p><p>而我将再度无畏</p><p>我曾强盛</p><p>而我将再度强盛</p><p>我曾为救世之主</p><p>而我将再度成为救世之主</p><p>我曾死去</p><p>而我将再度死去</p><p>我在此处，我的挚爱</p><p>你何其宏伟</p><p>你何其苍凉</p><p>你我同在，便不再需要死亡”</p><p>（未运行）\\\\</p><p>—— RA</p>"
	},
	{
		"id": "mf_sv_primrose",
		"name": "Primrose",
		"zh_name": "报春花",
		"source": "SSC",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 16,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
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
			"Main",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "磁力配重再分配",
				"description": "每轮1次，当报春花使用重型或超重型近战武器造成会心一击时，目标必须通过一次机体豁免，否则被击倒并陷入伏卧状态。"
			},
			{
				"name": "巧手轻抚",
				"description": "报春花装备的重型与超重型近战武器获得 +1 威胁。",
				"bonuses": [
					{
						"id": "range",
						"val": 1,
						"weapon_types": [
							"Melee"
						],
						"weapon_sizes": [
							"Heavy",
							"Superheavy"
						],
						"range_types": [
							"Threat"
						]
					}
				]
			}
		],
		"core_system": {
			"name": "莫比乌斯之虹",
			"description": "",
			"active_name": "微光武装",
			"activation": "Protocol",
			"active_effect": "在本场景余下时间内，你获得以下效果之一：<br>**虫洞之握（Wormhole Grasp）**<br>你的武器获得 +1 威胁，且你可以使用超重型武器执行守望。以此方式进行的攻击造成一半伤害、热度与燃烧。每轮1次，当你通过守望对一名角色造成伤害时，目标必须通过一次机体豁免，否则陷入缓慢状态，持续至其下回合结束。<br>**流光之盾（Shimmering Shield）**<br>当你处于掩护中时，针对你的近战攻击获得 +1 难度。此外，每当【璀璨免疫】重置时，你获得等同于 1d3 + 毅力的护盾。",
			"passive_name": "璀璨免疫",
			"passive_effect": "每当一名敌对角色对你的攻击未命中时，你在本场景余下时间内获得 +1 回避，最高叠加至 +3。若一次攻击会使此项加成超过 +3，则其重置为 +0。"
		},
		"description": "<p>报春花是斯密—岛野财团（SSC）LIM-AMOK系列的旗舰型号，也是SSC在广播（Broadcast）技术实验上的集大成之作。它被打造为近距离作战机体，具备出众的规避与牵制手段，擅长优雅的近战搏杀，同时提供灵活多变的交战距离选择。</p><p>它标志着SSC首次涉足大型肉搏装备领域——凭借高速肢体延展机构与磁力挂载点，即便挥舞巨型兵器也能游刃有余。其迅速拉近距离、掌控周遭广袤空域并规避任何反击的能力，使它深受那些偏爱直接、高效且完美无瑕解决方案的驾驶员青睐。</p>"
	},
	{
		"id": "mf_sv_purple_thorn",
		"name": "Purple Thorn",
		"zh_name": "紫棘",
		"source": "SSC",
		"mechtype": [
			"Artillery"
		],
		"pdf_page": 19,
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
			"sensor_range": 15,
			"tech_attack": 0,
			"save": 10,
			"speed": 3,
			"sp": 6
		},
		"mounts": [
			"Aux/Aux",
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "守夜",
				"description": "每轮2次，每当紫棘造成伤害时，它可立即瞬间移动至射程 3 内的一个空闲格。此瞬间移动在任何其他攻击结算之前发生。"
			},
			{
				"name": "祝圣弩箭系统",
				"description": "每轮1次，当紫棘使用副武器命中目标时，它可以造成 +3 额外伤害。"
			}
		],
		"core_system": {
			"name": "LAV 战术引擎",
			"description": "远程自动警戒引擎（Long-range Automatic Vigilance engine），简称LAV，是斯密—岛野财团（SSC）投入量产过的单体最强大整合系统之一。它能持续扫描周遭区域，以一触即发的精准打击封锁任何移动目标。",
			"active_name": "撕裂残酷与违常之物",
			"activation": "Quick",
			"active_effect": "你可以立即以自由动作执行一次交火。直到你下回合结束为止，每当你对一名敌对角色造成伤害时，目标必须进行一次系统豁免，失败则会被瞬间移动至由你选择的、距离其原始位置射程 3 内的一个空闲格。",
			"passive_name": "巡猎地平线",
			"passive_effect": "每轮2次，当一名处于你视线与射程内的敌对角色开始移动时，你可以以反应动作使用一件副武器对其发动一次攻击。"
		},
		"description": "<p>斯密—岛野财团（SSC）将大广播带来的技术融入自家产品线的步伐向来谨慎缓慢，他们宁愿在正式发布前对这项新技术的方方面面进行广泛测试与精密评估。最初的几次霎间构型试验均以惨败告终，后续测试也随之叫停，资源转向了更具前景的技术方向。然而，一小群执着的匠人仍纯粹出于热爱，继续打磨着原型机。正因如此，紫棘融汇了诸多废弃项目的零散成果，最终凝练出一套极具潜力的系统组合。</p><p>最终，高层察觉到了它的潜力，批准重启官方研发。紫棘建立在滑流模块与非爆裂型金斑蝶测试发射器的既有整合架构之上，最终获得了SSC有史以来批准过的最奇特的机动套件。通过附着追踪器并激发短促的定向滑流脉冲，紫棘能够以绝大多数机甲难以企及的方式迅速转移阵位。尽管其离经叛道的特质使其难以归入任何经典产品线，但它最终以独一无二的TIAX-UYL系列小规模试水推出，并取得了颇为可观的成功。</p>"
	},
	{
		"id": "mf_sv_koremasa",
		"name": "Koremasa",
		"zh_name": "维正",
		"source": "HA",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 22,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 6,
			"evasion": 10,
			"edef": 8,
			"heatcap": 8,
			"repcap": 4,
			"sensor_range": 5,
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
				"name": "等离子微光",
				"description": "处于超温危域时，维正享有软性掩护。"
			},
			{
				"name": "利用弱点",
				"description": "1/轮，处于超温危域时，若维正使感应范围内的一名敌对角色陷入缓慢或受损，该敌对角色同时承受 1 点热度。"
			},
			{
				"name": "诱陷",
				"description": "获得「诱陷」反应。<br>- **【诱陷（ENTRAP）】**（反应，1/轮） **触发**：维正以一次近战攻击命中了一名本轮已曾被其科技攻击成功命中的敌对角色。 该角色承受 2 点热度。"
			}
		],
		"core_system": {
			"name": "超载漏洞利用序列",
			"description": "",
			"active_name": "拉西斯之愚",
			"activation": "Quick",
			"active_effect": "你抛开一切顾忌，攀附到敌方机甲身上大肆破坏。移动至多等同于你速度的距离，并选择一名邻接且大小大于你的敌对机甲角色；你进入其占据的空间，且只要你留在其上，双方均处于交战状态。你视为附着于该目标之上；若其移动，你始终随之移动。攀附在机甲上时，你对该机甲发起的所有攻击均视为会心一击，但由此产生的伤害不掷双倍骰子。被攀附的机甲处于受损状态，且任何针对你的攻击承受 +1 难度。被攀附的机甲可以消耗一个快速动作，通过一次机体对抗检定尝试将你甩落。在本场景的剩余时间内，你可以消耗一个快速动作攀附一名邻接且大小大于你的敌对机甲角色。",
			"passive_name": "剖解反应炉",
			"passive_effect": "1/轮，当你对处于暴露状态的角色造成伤害时，目标承受 1d3+1 能量伤害，且必须通过一次工程豁免，否则被击倒伏卧并陷入受损，直到其下一回合结束。"
		},
		"description": "<p>“维正”由哈里逊兵工厂在拉斯沙姆拉及多个离散星域的秘密设施中研发，是军械库进军广播技术领域的代表作。为了与各大厂商的侦察、谍报及决斗型骨架抗衡，它摒弃常规设计，将系统与反应炉定向攻破技术推向极致。</p><p>“维正”将业界标准的信号干扰手段与哈里逊兵工厂的漏洞利用序列融为一体，得以迅速集火棘手目标并规避来袭火力。其小巧的体型与相对出色的机动性，甚至使其能够胜任机甲战以外的任务，因而成为众多秘密特工的制式装备——乃至高度标准化到开始兼作礼仪装束，被许多驾驶员视作地位与威望的象征。</p><p>为了给更具经验的驾驶员提供额外战术手段，“维正”配备了强力磁力抓握调节装置以及攀附敌方机甲的专用协定。尽管哈里逊兵工厂并不提倡常规使用这类系统，但它们仍作为备选方案保留下来，专供那些走投无路、鲁莽无畏或英勇无惧、将战果置于自身生还之上的驾驶员使用。</p>"
	},
	{
		"id": "mf_sv_leoleth",
		"name": "Leoleth",
		"zh_name": "狮怒",
		"source": "HA",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 25,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 10,
			"edef": 6,
			"heatcap": 7,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": -2,
			"save": 10,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "寸步不让",
				"description": "在自己回合结束时，若狮怒本回合尚未消耗任何标准移动，它可以消耗一个自由动作，使用一件本回合尚未使用过的近战武器进行交火。"
			},
			{
				"name": "啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊",
				"description": "狮怒进行的所有远程攻击承受 +2 难度。"
			},
			{
				"name": "疾步如飞",
				"description": "狮怒不会因进入交战而损失任何移动力。"
			}
		],
		"core_system": {
			"name": "液压过载",
			"description": "",
			"active_name": "狂怒",
			"activation": "Protocol",
			"active_effect": "在本场景的剩余时间内，每当你回合开始时掷 1d6 并获得对应效果。所有效果均持续至你下一回合开始：<br>1 屠戮（Decimate）：你周围的一片爆发 1 区域变为困难地形，且你的会心一击造成 +3 额外伤害。<br>2 迅捷（Swift）：你可以立即以一个自由动作进行推进，且你的回避提高 2 点。<br>3 延伸（Reach）：你的近战武器获得 +1 威胁与可靠 2。<br>4 爆燃（Combust）：选择视线及感应范围内的一片溅射 1 区域。所有至少部分处于该区域内的角色必须通过一次机体豁免，否则承受 2d6 动能伤害并被击倒伏卧。<br>5 壁垒（Bulwark）：你视线内的所有敌对角色在攻击除你以外的角色时承受 +1 难度。<br>6 憎恨（Hatred）：每当你受到来自敌对角色的伤害时，该敌对角色承受 3 点能量伤害。",
			"passive_name": "全系统赤红",
			"passive_effect": "当你即将承受结构伤害时，你不承受任何溢出伤害，并获得硬性掩护的增益，直到当前回合结束。"
		},
		"description": "<p>“狮怒”最初旨在担任哈里逊兵工厂的主力游击散兵单位，但在测试后期因一项致命缺陷而被封存——每当驾驶员尝试使用远程瞄准系统时，机体便会持续产生严重干扰。受此故障与配套技术匮乏的拖累，“狮怒”项目惨遭腰斩，其资源也被拆解调往他处。随着大广播的开启，哈里逊兵工厂意识到这是重启过往退役项目的良机，而“狮怒”正是最具潜力的候选者。尽管其液压系统与瞄准系统之间仍存在严重的兼容性问题，但永续动量传导领域的新突破为这台机甲提供了另类的冲击速率调节方案。正式投产后，“狮怒”凭借将势能以前所未有的速度转化为爆发性动能移动的能力迅速走红。其管路切换系统的布尔二元特征，使“狮怒”得以在短短数秒内于超高机动形态与势不可挡的自然之力之间自由切换，在多变交战区与复杂地形中表现得尤为出色。</p>"
	}
];

const weapons = [
	{
		"id": "mw_sv_rend_nexus",
		"name": "Rend Nexus",
		"zh_name": "撕裂巢房",
		"mount": "Main",
		"type": "Nexus",
		"source": "HORUS",
		"license": "Sluagh",
		"license_id": "mf_sv_sluagh",
		"license_level": 1,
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
				"val": "1d3+1"
			}
		],
		"on_crit": "直到你下个回合结束前，下一次针对你的攻击承受+2难度。",
		"description": "“我呼唤你们，啊，受诅的亡魂们，坐下来，向我诉说我们所造就的一切恐怖吧！”"
	},
	{
		"id": "mw_sv_nightfare_nexus",
		"name": "Nightfare Nexus",
		"zh_name": "夜行巢房",
		"mount": "Auxiliary",
		"type": "Nexus",
		"source": "HORUS",
		"license": "Sluagh",
		"license_id": "mf_sv_sluagh",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_smart"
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
				"type": "Energy",
				"val": "3"
			}
		],
		"on_hit": "目标获得软性掩护，直到你下个回合开始。",
		"description": "夜行巢房指挥着一小群超充磁力无人机，能在数秒内撕碎金属或血肉。它们狂暴肆虐所掀起的纯粹伟力会在身后留下浓密的黑色残骸烟云。对于身陷这片烟云中的人而言，仿佛世间所有光芒都已消逝，只余无尽永夜。"
	},
	{
		"id": "mw_sv_blink_bolt_launcher",
		"name": "Blink Bolt Launcher",
		"zh_name": "瞬移弩箭发射器",
		"mount": "Auxiliary",
		"type": "Launcher",
		"source": "SSC",
		"license": "Purple Thorn",
		"license_id": "mf_sv_purple_thorn",
		"license_level": 1,
		"sp": 1,
		"tags": [
			{
				"id": "tg_seeking"
			},
			{
				"id": "tg_reliable",
				"val": 1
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
				"val": "2"
			}
		],
		"description": "尽管外观宛如一具普通的弩箭发射器，但瞬移特征让这件武器从“堪用”跃升为了TIAX-UYL系列的标志性装备。每一枚金属箭镞的前端都嵌有微型追踪器，与机体内置的TIAX系统相连。虽然它的破坏力不如同时代的其他武器，但其弩箭能够直接瞬间移动穿透掩护、直击敌军要害，由此带来了无与伦比的可靠性。"
	},
	{
		"id": "mw_sv_shredder_cannon",
		"name": "Shredder Cannon",
		"zh_name": "碎甲大炮",
		"mount": "Main",
		"type": "Cannon",
		"source": "SSC",
		"license": "Purple Thorn",
		"license_id": "mf_sv_purple_thorn",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_accurate"
			},
			{
				"id": "tg_loading"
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
				"val": "3"
			}
		],
		"on_hit": "目标陷入离散状态，且所有角色针对目标进行的全部攻击掷骰均获得 +1，持续至你下回合结束。",
		"description": "斯密—岛野财团（SSC）碎甲大炮由三段式自动瞄准系统与短管大炮构成，可发射压缩活性铁磁破片，径直撕穿装甲。此外，其内置瞄准系统还能借由弹头产生的磁力牵引，将友军火力直接导引至目标弱点。"
	},
	{
		"id": "mw_sv_thermal_death_axe",
		"name": "Thermal Death Axe",
		"zh_name": "热能夺命斧",
		"mount": "Heavy",
		"type": "Melee",
		"source": "HA",
		"license": "Leoleth",
		"license_id": "mf_sv_leoleth",
		"license_level": 2,
		"sp": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 1
			}
		],
		"profiles": [
			{
				"name": "标准",
				"range": [
					{
						"type": "Threat",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d6+2"
					}
				]
			},
			{
				"name": "雷霆",
				"range": [
					{
						"type": "Threat",
						"val": 2
					}
				],
				"damage": [
					{
						"type": "Energy",
						"val": "2d6+2"
					}
				],
				"tags": [
					{
						"id": "tg_ap",
						"val": 0
					}
				]
			}
		],
		"effect": "你可以使用此武器发动攻击而无需消耗或拥有充能，且即便没有剩余充能，此武器仍可被摧毁。发动攻击时，你可以消耗 1 次充能以使用「雷霆」模式。在你回合结束时，若你至少留有 4 空间未消耗的移动力，此武器获得 1 次充能。",
		"description": "热能夺命斧由一柄巨大的热能斧刃和强劲的陀螺喷射器构成。其设计源自摇篮星的古老武艺，利用实验性动量传导技术为斧刃蓄能，并将其势不可挡地推穿沿途的一切阻隔。原型阶段它原本被命名为「热能动量斧」，但早期测试中展现出的极致残暴令测试人员给它起了如今的绰号，最终也成了它的正式名称。"
	},
	{
		"id": "mw_sv_thunder_sword",
		"name": "Thunder Sword",
		"zh_name": "雷霆剑",
		"mount": "Main",
		"type": "Melee",
		"source": "HA",
		"license": "Leoleth",
		"license_id": "mf_sv_leoleth",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_heat_self",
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
				"type": "Kinetic",
				"val": "1d6"
			}
		],
		"on_hit": "直到你下一回合结束前，若受到此攻击伤害的角色自主移动，每移动 1 空间便承受 1 点 AP 能量伤害，上限为 5 点。",
		"description": "雷霆剑是一种奇特的兵器。它由剑柄上的巨型电池供能，使强大电流沿剑身奔涌。一旦命中，电击便会干扰目标的移动系统，只要对方强行驱动便会遭受重创。"
	},
	{
		"id": "mw_sv_bizarre_cannon",
		"name": "Bizarre Cannon",
		"zh_name": "奇异大炮",
		"mount": "Heavy",
		"type": "Cannon",
		"profiles": [
			{
				"name": "奇异大炮",
				"range": [
					{
						"type": "Line",
						"val": 15
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "2D6"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					},
					{
						"id": "tg_inaccurate"
					},
					{
						"id": "tg_heat_self",
						"val": 1
					}
				],
				"on_attack": "你承受 2 AP 动能伤害，并沿射击反方向被击退 2 格。"
			},
			{
				"name": "多加黑火药",
				"range": [
					{
						"type": "Line",
						"val": 15
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "2d6"
					},
					{
						"type": "Explosive",
						"val": "1d6"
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
				"on_attack": "你承受 3 AP 动能伤害，并朝任意方向被击退 3 格。",
				"on_hit": "目标必须通过一次机体豁免，否则进入伏卧状态。"
			}
		]
	},
	{
		"id": "mw_sv_breech_loading_swivel_gun",
		"name": "Breech-loading Swivel Gun",
		"zh_name": "后装旋转炮",
		"mount": "Main",
		"type": "Cannon",
		"source": "IPS-N",
		"license": "Fitzgerald",
		"license_id": "mf_sv_fitzgerald",
		"license_level": 1,
		"profiles": [
			{
				"name": "单发",
				"range": [
					{
						"type": "Range",
						"val": 10
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d6+2"
					}
				],
				"tags": [
					{
						"id": "tg_loading"
					}
				]
			},
			{
				"name": "霰弹",
				"range": [
					{
						"type": "Line",
						"val": 10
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
						"id": "tg_heat_self",
						"val": 2
					},
					{
						"id": "tg_reliable",
						"val": 3
					}
				],
				"effect": "一次性射出全部三发弹药后，该武器必须先装填才能再次射击。",
				"on_hit": "目标必须进行一次机体豁免，否则在你的下一回合结束前进入离散状态。"
			}
		],
		"effect": "这门大炮在需要装填前可以射击三次。你可以选择使用霰弹（Grapeshot）配置一次性射出全部三发弹药。",
		"description": "306磅重的钨块足以解决大多数问题。"
	},
	{
		"id": "mw_sv_rapier_class_carronade",
		"name": "Rapier Class Carronade",
		"zh_name": "细剑级卡隆炮",
		"mount": "Main",
		"type": "Cannon",
		"source": "IPS-N",
		"license": "Fitzgerald",
		"license_id": "mf_sv_fitzgerald",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 2
			},
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Line",
				"val": 8
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6+1"
			}
		],
		"effect": "此武器无视掩护，并对线形范围内的所有物体与地形造成 10 AP 动能伤害。",
		"description": "卡隆炮的运作遵循一条朴素的原理：在拆迁铁球面前，根本不存在掩护这回事。于是，IPS-N造出了那颗拆迁铁球，把它塞进炮膛里，然后租借给那些慧眼识珠、懂得“一大坨高速飞行的勤劳金属块”真正精髓的买主。"
	},
	{
		"id": "mw_sv_eternity_hammer",
		"name": "Eternity Hammer",
		"zh_name": "永恒之锤",
		"mount": "Superheavy",
		"type": "Melee",
		"source": "SSC",
		"license": "Primrose",
		"license_id": "mf_sv_primrose",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 1
			},
			{
				"id": "tg_overkill"
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 2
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
			},
			{
				"type": "Burn",
				"val": "2"
			}
		],
		"on_hit": "与目标邻接的敌对角色必须进行一次敏捷豁免，失败则受到 2 点燃烧。",
		"description": "作为LIM-AMOK系列的压轴之作之一，永恒之锤与周边繁复精巧的设计形成了鲜明对照。极简之中亦藏优雅。任何结构所能承受的纯粹巨力都有上限，敌人所能仰赖的护盾类型终究有限，而驾驶员未命中的次数也总有尽头。当你手握世间最大、最强的战锤时，整个世界在眼中都会沦为一颗钉子。"
	},
	{
		"id": "mw_sv_acrasial_falcata",
		"name": "Acrasial Falcata",
		"zh_name": "狂逸法尔卡塔弯刀",
		"mount": "Superheavy",
		"type": "Melee",
		"source": "SSC",
		"license": "Primrose",
		"license_id": "mf_sv_primrose",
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
				"val": "2d6+4"
			}
		],
		"effect": "获得【锋锐回击】反应。",
		"actions": [
			{
				"name": "锋锐回击",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "一名位于你视线内的敌对角色试图以近战攻击命中你。",
				"detail": "该次攻击获得 +1 难度。若该攻击未命中，攻击者受到 3 点 AP（穿甲）动能伤害，且必须通过一次机体豁免，否则被击倒并陷入伏卧状态。"
			}
		],
		"description": "斯密—岛野财团（SSC）绝不承认外界强加于狂逸法尔卡塔弯刀这类武器上的俗称。那种叫法粗鄙不堪，是对设计大师造诣的粗暴曲解。修长优雅的剑身，仿照远古摇篮星的风格锻造；剑柄内藏闪印供弹机构；护手中嵌入微型火炮，足以向心怀不轨的袭扰者致以最完美的回应。法尔卡塔弯刀绝非区区“枪剑”——它太锋利、太精巧、太惊艳，岂是如此浅薄的字眼所能涵盖的。"
	},
	{
		"id": "mw_sv_rend_axe",
		"name": "Rend Axe",
		"zh_name": "撕裂战斧",
		"mount": "Main",
		"type": "Melee",
		"source": "SSC",
		"license": "Primrose",
		"license_id": "mf_sv_primrose",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_unique"
			},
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
				"val": "2"
			}
		],
		"effect": "你可以不消耗也不需要充能就使用此武器进行攻击，且即便此武器已无剩余充能，它仍可能因结构伤害或其他效果而被摧毁。在你的回合开始时，你可以消耗1点充能，以自由动作使用此武器发动一次攻击。",
		"on_crit": "目标陷入离散状态，持续至其下回合开始。",
		"description": "作为斯密—岛野财团（SSC）较具实验性的造物之一，撕裂战斧堪称设计杰作。它由铁磁刃身与定向推进系统构成，能够发动疾速斩击，刺穿并剥离目标装甲。"
	},
	{
		"id": "mw_sv_rendwire_sickle",
		"name": "Rendwire Sickle",
		"zh_name": "裂丝镰刃",
		"mount": "Main",
		"type": "Melee",
		"source": "HA",
		"license": "Koremasa",
		"license_id": "mf_sv_koremasa",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_overkill"
			},
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d3+1"
			}
		],
		"on_hit": "目标必须通过一次机体豁免，否则陷入受损，直到其下一回合结束。",
		"description": "裂丝镰刃是一种复合兵器，将细丝锁链与充能利刃融为一体，使使用者能在直接割裂目标的同时缠锁其四肢。"
	},
	{
		"id": "mw_sv_fusionbleed_shuriken",
		"name": "Fusionbleed shuriken",
		"zh_name": "聚变蚀流手里剑",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "HA",
		"license": "Koremasa",
		"license_id": "mf_sv_koremasa",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 5
			},
			{
				"id": "tg_heat_self",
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
				"type": "Energy",
				"val": "1"
			},
			{
				"type": "Heat",
				"val": "1"
			}
		],
		"on_hit": "你还可以对原目标射程 5 内的另一名不同角色发动一次次级攻击。后续命中无法重复触发此效果。以此方式发动的攻击不会使你承受任何额外热度。",
		"description": "聚变蚀流手里剑专为趁敌不备而研制，内部装有微型等离子电池，既能在命中瞬间提供二次推进，又能用来扰乱目标反应炉的稳定。这类兵器形态与尺寸繁多，驾驶员可根据审美偏好与气动性能自由挑选款式。它们已成为潜行者与智计之士的标志，往往既是致命的战具，亦是身份的象征。"
	},
	{
		"id": "mw_sv_wavemaker_grenade_launcher",
		"name": "Wavemaker Grenade Launcher",
		"zh_name": "造浪者榴弹发射器",
		"mount": "Main",
		"type": "Launcher",
		"source": "IPS-N",
		"license": "Hazard",
		"license_id": "mf_sv_hazard",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_arcing"
			},
			{
				"id": "tg_reliable",
				"val": 2
			},
			{
				"id": "tg_limited",
				"val": 4
			},
			{
				"id": "tg_inaccurate"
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
				"type": "Explosive",
				"val": "1d6"
			}
		],
		"description": "作为IPS-N目前主打的中程人群控制武器，造浪者已在战场上屡次大显身手。基于IPS-N弹药筒系统打造，它稳定压退推进敌军的能力使其几乎遍布每一条前线。"
	},
	{
		"id": "mw_sv_hrr_seneschal",
		"name": "HRR-SENESCHAL",
		"zh_name": "HRR-总管",
		"mount": "Main",
		"type": "Rifle",
		"source": "IPS-N",
		"license": "Hazard",
		"license_id": "mf_sv_hazard",
		"license_level": 3,
		"sp": 1,
		"tags": [
			{
				"id": "tg_reliable",
				"val": 2
			},
			{
				"id": "tg_heat_self",
				"val": 1
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 20
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6"
			}
		],
		"description": "作为IPS-N投入主线量产的最具实验性的武器，HRR-总管堪称行星地表线列步兵的标志。凭借其辽阔的作战射程、稳定的输出表现以及在复杂地形中借势发挥的能力，仅凭它的现身，许多战斗便已在打响之前画上句号。"
	},
	{
		"id": "mw_sv_panic_breaker",
		"name": "Panic Breaker",
		"zh_name": "破慌者",
		"mount": "Heavy",
		"type": "Cannon",
		"source": "IPS-N",
		"license": "Hazard",
		"license_id": "mf_sv_hazard",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_reliable",
				"val": 4
			},
			{
				"id": "tg_knockback",
				"val": 2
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
				"type": "Kinetic",
				"val": "6"
			}
		],
		"description": "破慌者是危境许可体系中最受欢迎的装备，因为它即便在最凶险的绝境下也能扭转战局。这种在高压下展现出的纯粹威力赋予了它这一名号，也让它在所有偏爱最直接解决问题方式的驾驶员心中占据了特殊地位。"
	},
	{
		"id": "mw_sv_shimmering_blade",
		"name": "Shimmering Blade",
		"zh_name": "流光之刃",
		"mount": "Main",
		"type": "Melee",
		"source": "HORUS",
		"license": "Naga",
		"license_id": "mf_sv_naga",
		"license_level": 1,
		"sp": 1,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 5
			},
			{
				"id": "tg_smart"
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
		"on_crit": "你获得2护盾，且你的目标必须通过一次系统豁免，否则直到其下个回合结束前陷入缓慢状态。",
		"description": "“流血吧，崩裂吧，枯槁之物啊，流下你欢愉与痛苦的泪水吧，因为它们将饱足我的饥渴，直至时间尽头。”"
	},
	{
		"id": "mw_sv_binding_fangs",
		"name": "Binding Fangs",
		"zh_name": "束缚毒牙",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "HORUS",
		"license": "Naga",
		"license_id": "mf_sv_naga",
		"license_level": 2,
		"sp": 1,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 5
			},
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_seeking"
			},
			{
				"id": "tg_limited",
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
				"val": "1d3"
			}
		],
		"effect": "使用此武器发动攻击时无需消耗或拥有充能，且即便没有剩余充能，此武器仍可能被摧毁（因结构伤害或其他效果所致）。",
		"on_hit": "你可以消耗1点充能。若如此做，你承受1热度，且目标进入锁定状态。",
		"description": "L-map{23.1}：[通讯记录]\nOctoPiss：那个眼睛谜题有进展吗？我把那些图全翻了一遍，啥也没找着\nBr1ghtG0T：有！那是用加密的旧摇篮星摩斯电码藏在音频图谱里的，链到了一个古老的维基站点\nOctoPiss：有啥有意思的东西，或者关于那个叫REX的家伙的线索没？\nBr1ghtG0T：还没，不过找到份制造蓝图，感觉像是某种纳米机械匕首，打算今晚打出来\nOctoPiss：帅爆了\nOctoPiss：有新情况没？\nOctopiss：喂？哥们都过了一周了，你到底跑哪儿去了？\nBr1ghtG0T：你 无 处 可 藏\n[记录结束]"
	},
	{
		"id": "mw_sv_weeping_lance",
		"name": "Weeping Lance",
		"zh_name": "泣泪长枪",
		"mount": "Heavy",
		"type": "Melee",
		"source": "HORUS",
		"license": "Naga",
		"license_id": "mf_sv_naga",
		"license_level": 3,
		"sp": 2,
		"tags": [
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_thrown",
				"val": 5
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6+3"
			}
		],
		"effect": "当你使用此武器发动攻击并消耗锁定时，你可以选择放弃锁定提供的+1准度。若如此做，此武器的伤害变为2d6+4。",
		"description": "“泣泪长枪”这一名称与其说指代某件特定造物，不如说是一个描述其共通特征的宽泛称谓。这类武器通常仅由一截握柄及或许一根引导构型组成，其功能与其说是常规近战武装，倒更像是某种纳米机械投送器具。一只储液罐连接在武器柄首，预制好的纳米机械在其中周而复始地循环流淌，营造出一柄仿佛永不停歇地滴落汁液的长枪外观。一旦命中，纳米机械便会立刻激活，疯狂啃噬它们所能触及的一切系统或外露核心。"
	}
];

const systems = [
	{
		"id": "ms_sv_the_morrigan_class_nhp",
		"name": "The Morrígan-class NHP",
		"zh_name": "莫瑞甘级NHP",
		"source": "HORUS",
		"license": "Sluagh",
		"license_id": "mf_sv_sluagh",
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
		"effect": "你的机甲获得AI标签以及快速科技动作“三头同盟”。",
		"actions": [
			{
				"name": "三头同盟",
				"activation": "Quick Tech",
				"detail": "选择感应范围内的一名盟友角色。直到你下个回合结束前，无论你们之间的实际距离如何，你所选的盟友始终视为与你邻接，且所有针对其的攻击承受+2难度。"
			}
		],
		"description": "“莫要担忧！那一切饥渴此刻皆已消散\n“它曾在此停留片刻，又随破晓的晨光再度离去\n“重新退回那柄受魔附身的利剑之中\n“如今留存下来的便只有我们，\n“你，还有我，以及RA！”"
	},
	{
		"id": "ms_sv_o_trickery",
		"name": "O' Trickery",
		"zh_name": "诡计作祟",
		"source": "HORUS",
		"license": "Sluagh",
		"license_id": "mf_sv_sluagh",
		"license_level": 1,
		"type": "Tech",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "新月灰鸟之飞",
				"activation": "Invade",
				"detail": "直到下一轮结束前，若你的目标执行一项你将成为潜在目标的动作，其必须以你作为该动作的目标。"
			},
			{
				"name": "游荡啸风之猎",
				"activation": "Invade",
				"detail": "你的目标必须通过一次系统豁免，否则将被瞬间移动至与距离最近的角色邻接的一处空闲格中。若有多名角色并列最近，由你选择。此效果每场景对每名角色只能使用1次。"
			}
		],
		"description": "“而这套荷鲁斯（HORUS）系统会强行闯入，劫持瞄准阵列，强制将焦点锁死在使用者的位置上并覆写决策节点。”\n“真是太棒了。”\n“哦，还有这个，它会把目标直接拽到使用者身旁。”\n“啊，这肯定不会出任何岔子，对吧。”"
	},
	{
		"id": "ms_sv_twilight_swarm",
		"name": "Twilight Swarm",
		"zh_name": "暮光集群",
		"source": "HORUS",
		"license": "Sluagh",
		"license_id": "mf_sv_sluagh",
		"license_level": 2,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_overshield"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "亡军之诅",
				"activation": "Quick Tech",
				"detail": "你获得等同于1d6+毅力的护盾。"
			},
			{
				"name": "不息亡者之冠",
				"activation": "Free",
				"detail": "感应范围内的一名盟友角色获得等同于你当前护盾值的护盾，随后你受到等量的能量伤害。此伤害无法以任何方式被阻止。你每轮只能执行此动作1次。"
			}
		],
		"description": "“啊，阿佩普（APEP），我看得见你的饥渴、你的嗜血与你的暴怒。你这野兽般的东西在此毫无容身之地！他们的灵魂归我所有，由我握持、珍藏，并永世爱怜！”"
	},
	{
		"id": "ms_sv_bleakshadow_gate",
		"name": "Bleakshadow Gate",
		"zh_name": "苍影之门",
		"source": "HORUS",
		"license": "Sluagh",
		"license_id": "mf_sv_sluagh",
		"license_level": 3,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "永夜之眼",
				"activation": "Quick Tech",
				"detail": "直到你下个回合结束前，每当你或感应范围内的盟友每回合首次命中一名正享有软性掩护或硬性掩护的敌人时，其造成+3额外伤害。每当此效果触发时，你受到2点能量伤害。此伤害无法以任何方式被减免。"
			}
		],
		"description": "“无论生灵抑或罪人，皆无处躲避我的视线。\n“因我并非在光明中寻觅他们，而是在光明消亡之处\n“而在寻得之所，切记此言\n“世上并无RA\n“唯有我独存”"
	},
	{
		"id": "ms_sv_superpositional_profile",
		"name": "Superpositional Profile",
		"zh_name": "叠加态轮廓",
		"source": "SSC",
		"license": "Purple Thorn",
		"license_id": "mf_sv_purple_thorn",
		"license_level": 3,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "闪曳",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你成为一次远程攻击的目标。",
				"detail": "消耗1点充能，该次攻击获得 +2 难度；若该攻击未命中，你可以立即瞬间移动至射程 3 内的一个格。"
			}
		],
		"description": "这是在守夜型（VIGIL-Type）瞬移系统基础上进行的改良，更偏重于发掘其前代系统的滑流能力。叠加态轮廓会生成一层短暂的“模糊”全息投影笼罩机甲全身，令敌方瞄准系统与驾驶员双双陷入迷惑。"
	},
	{
		"id": "ms_sv_pinpoint_mark",
		"name": "Pinpoint Mark",
		"zh_name": "精准标记",
		"source": "SSC",
		"license": "Purple Thorn",
		"license_id": "mf_sv_purple_thorn",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "超聚焦",
				"activation": "Quick",
				"detail": "消耗1点充能，选择一名位于你感应范围内的角色：你对该目标进行的攻击掷骰额外获得 +1，且其始终视为处于你远程武器的射程之内。若你执行了任何会影响其他敌对角色的动作，此效果立即结束。除非当前目标被摧毁或本场景结束，否则你无法选择新的目标。"
			}
		],
		"description": "TIAX-UYL系列搭载的精准标记系统旨在帮助驾驶员集中火力消灭高优先目标，同时封死其一切逃生企图。该系统将滑流技术改作他用，在被标记目标身上开启局部裂隙，从而令使用者实质上能够将打击瞬间移动至远超常规有效射程之处。"
	},
	{
		"id": "ms_sv_w_i_n_g",
		"name": "W.I.N.G",
		"zh_name": "W.I.N.G",
		"source": "HA",
		"license": "Leoleth",
		"license_id": "mf_sv_leoleth",
		"license_level": 1,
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
				"name": "强化机动套件",
				"activation": "Protocol",
				"detail": "你可以消耗一次充能，清除所有非自身施加的伏卧、缓慢与固定状况。在本回合剩余时间内，你无视困难地形，并可无视掩护大小直接越过掩护移动。"
			}
		],
		"description": "W.I.N.G 机动套件专为应对高度依赖机动的机甲在战场上遭遇的各类险阻而研发。该系统由大量安装于机甲腿部与足部的微型推进器组成，能够在险恶地形中实现迅捷换位。"
	},
	{
		"id": "ms_sv_jormungandr_class_nhp",
		"name": "Jörmungandr-Class NHP",
		"zh_name": "耶梦加得级 NHP",
		"source": "HA",
		"license": "Leoleth",
		"license_id": "mf_sv_leoleth",
		"license_level": 3,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ai"
			}
		],
		"effect": "• 每回合你首次受到来自敌对角色的伤害时，你会自动反击，并必须立即消耗一次反应，使用非超重型近战攻击攻击威胁范围内最近的角色（无论敌我）。若有多名角色并列最近，则随机攻击其中一名。<br>• 你对处于缓慢或受损状态的目标发动近战攻击命中时，造成 +1d6 额外伤害。<br>• 每当你发动一次攻击时，你承受 1 点热度。<br>你可以消耗一个协定开始关闭此系统；系统将于你下一回合开始时关闭。",
		"actions": [
			{
				"name": "自动反击核心",
				"activation": "Protocol",
				"detail": "当自动反击核心（A.R.C）系统处于激活状态时，你获得以下效果："
			}
		],
		"description": "耶梦加得最初是作为拉斯沙姆拉众多锻造厂的工业管理型 NHP 而诞生的，但在研发早期便因难以预测且过度暴力的倾向遭到弃用。直到后来被重新启用并投入战斗模拟测试，工程师们才发掘出它的真正潜力。他们顺应其对刺激做出过激反应的习性，借助人工植入的忠诚、重重使用限制器，以及改编自大广播的虚假记忆，才一步步将其改造成勉强可用的实用系统。凭借自动反击核心，耶梦加得化作了一件暴烈、凶狠而残酷的无双杀器——而且绝大多数时候都会朝向敌对目标。即便如此，仍建议驾驶员至少每周对耶梦加得执行一次循环重置，以防万一。"
	},
	{
		"id": "ms_sv_zip_type_engine",
		"name": "ZIP TYPE ENGINE",
		"zh_name": "ZIP 型引擎",
		"source": "HA",
		"license": "Leoleth",
		"license_id": "mf_sv_leoleth",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "每当你因标准移动或推进以外的方式移动时，你可以将该次移动视为瞬间移动。若如此做，你对自己造成 1 点 AP 能量伤害。",
		"description": "ZIP 型引擎直接取材自大广播并被仓促塞进了狮怒牌照中，能够提供迅捷却不太可靠的短距瞬移爆发。该装置原本计划纳入孙子牌照，但因被判定过于危险且“完全没有必要”而遭搁置。哈里逊兵工厂还特别提醒：任何情况下都切勿让其沾水。"
	},
	{
		"id": "ms_sv_hyper_engineered_munitions",
		"name": "HYPER ENGINEERED MUNITIONS",
		"zh_name": "超精工弹药",
		"source": "SSC",
		"license": "Purple Thorn",
		"license_id": "mf_sv_purple_thorn",
		"license_level": 3,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "装填弹药",
				"activation": "Protocol",
				"detail": "选择一个仅装有远程武器的武器挂载：直到你下回合开始为止，每当你使用该挂载上的武器命中一名敌对角色时，目标受到 1 点 AP（穿甲）动能伤害，且必须通过一次机体豁免，否则陷入受损状态，持续至其下回合结束。"
			}
		],
		"description": "斯密—岛野财团（SSC）缔造了终极奢侈品：纯手工匠制弹药。每一位匠人皆倾尽毕生所学，亲手雕琢每一枚弹药，在微观尺度下将金属折叠扭结成繁复精密的分形结构，化作威力不可思议的战争利器。每一件都是独一无二的艺术品，却只服务于一个纯粹的目标——毫无保留的暴力。"
	},
	{
		"id": "ms_sv_trajectory_arc_mapper",
		"name": "Trajectory Arc Mapper",
		"zh_name": "弹道弧线测绘仪",
		"source": "SSC",
		"license": "Purple Thorn",
		"license_id": "mf_sv_purple_thorn",
		"license_level": 1,
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你攻击一名与你距离恰好等于所用武器射程的角色时，你获得 +1 准度。",
		"description": "作为大广播所带来的最具泛用性的技术之一，弹道弧线测绘仪利用预设预测算法为瞄准系统分担运算负荷，从而大幅提升了射击精度。"
	},
	{
		"id": "ms_sv_grit_latch_magnets",
		"name": "Grit Latch Magnets",
		"zh_name": "砂砾磁锁",
		"source": "IPS-N",
		"license": "Fitzgerald",
		"license_id": "mf_sv_fitzgerald",
		"license_level": 3,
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
				"name": "强化爆破",
				"activation": "Quick",
				"detail": "消耗 1 次充能并选择你感应范围内的一处溅射 1 区域。该区域内的所有角色获得 1 点装甲，直至你的下一回合结束。"
			}
		],
		"description": "砂砾磁锁最初用于快速修补船体破口，是IPS-N独创的技术革新。它由紧密压制成球体的金属细砂构成，激活后砂砾向外爆散成一片云雾，通过磁力吸附在附近所有金属表面上。附着在颗粒上的微型热能装药随即迅速燃烧，几乎瞬间将其熔凝为一层熔渣——由此形成了一层虽短暂却行之有效的护甲。"
	},
	{
		"id": "ms_sv_heaer",
		"name": "HEAER",
		"zh_name": "高爆反万物弹",
		"source": "IPS-N",
		"license": "Fitzgerald",
		"license_id": "mf_sv_fitzgerald",
		"license_level": 1,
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
		"effect": "每当你使用步枪、发射器或大炮摧毁一名敌对角色时，你可以消耗 1 次充能使其猛烈爆炸。位于被摧毁角色爆发 1 范围内的所有角色必须进行一次敏捷豁免，否则承受 1d6+1 AP 动能伤害。",
		"description": "被称为“高爆反万物弹”（HIGH EXPLOSIVE ANTI EVERYTHING ROUNDS）的弹药被尽可能塞满了高爆炸药，能带来毁灭性——尽管不太稳定——的破坏效果。"
	},
	{
		"id": "ms_sv_hull_break_thrusters",
		"name": "Hull-break Thrusters",
		"zh_name": "破壳推进器",
		"source": "IPS-N",
		"license": "Fitzgerald",
		"license_id": "mf_sv_fitzgerald",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "全速前进",
				"activation": "Quick",
				"detail": "消耗 1 次充能：你沿任意方向直线飞行至多等于你速度的距离，可穿过敌对角色。在此次移动期间你穿过或变得与其邻接的所有敌对角色必须进行一次机体豁免，否则进入伏卧状态并承受 3 AP 动能伤害。你每穿过一个被占据的格子，自身便承受 1 AP 动能伤害。此次移动无视交战且不会触发反应。"
			}
		],
		"description": "破壳推进器最初脱胎于纳尔逊标志性的冲压喷射技术，却将其引向了全新的方向。操控性与生存性被尽数抛诸脑后，一切只为纯粹的推力。既然能直接撞穿对手，又何必绕道而行？"
	},
	{
		"id": "ms_sv_flourishing_twirl",
		"name": "Flourishing Twirl",
		"zh_name": "华丽旋舞",
		"source": "SSC",
		"license": "Primrose",
		"license_id": "mf_sv_primrose",
		"license_level": 3,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "旋转",
				"activation": "Quick",
				"detail": "选择一件你已挂载的武器，位于其威胁范围内且处于你视线中的所有敌对角色都必须进行一次敏捷豁免，失败则受到 5 点动能伤害并陷入受损状态，持续至其下回合结束；成功则仅受到一半伤害。"
			}
		],
		"description": "与同系列的其他姐妹部件不同，华丽旋舞子系统的名字极其直白地概括了它的功能：通过令机体绕Y轴高速旋转，手中握持的任何大型武器都能将周遭敌军席卷殆尽。然而，这一功能仅占整套系统的一半——另一半则由陀螺仪平衡装置构成，专门用来防止舱内驾驶员晕得天旋地转。"
	},
	{
		"id": "ms_sv_dazzling_wind",
		"name": "Dazzling Wind",
		"zh_name": "炫风",
		"source": "SSC",
		"license": "Primrose",
		"license_id": "mf_sv_primrose",
		"license_level": 1,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "飞跃",
				"activation": "Quick",
				"detail": "沿直线飞行等同于你速度的距离。在移动结束时，你可以选择一名与你邻接的敌对角色；目标必须进行一次机体豁免，失败则被击倒并陷入伏卧状态。"
			}
		],
		"description": "尽管其名称并未流露出真实用途，炫风组件却仍是斯密—岛野财团（SSC）LIM-AMOK系列的核心组成部分。强力的液压机动强化装置让驾驶员能够纵跃战场，轻松越过任何地形或敌军。然而令使用者颇为头疼的是，每次重新充能后，都必须经过极其漫长繁琐的人工重新组装，方能发挥出最大作战效能。"
	},
	{
		"id": "ms_sv_makibishi_magnets",
		"name": "Makibishi Magnets",
		"zh_name": "磁力铁蒺藜",
		"source": "HA",
		"license": "Koremasa",
		"license_id": "mf_sv_koremasa",
		"license_level": 1,
		"type": "Deployable",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_mine"
			}
		],
		"effect": "使用时，你可以选择额外消耗一次充能；若如此做，你可以在有效空间内再部署一枚地雷。",
		"actions": [
			{
				"name": "部署磁力铁蒺藜",
				"activation": "Quick",
				"detail": "在有效空间内部署一枚磁力铁蒺藜地雷。"
			}
		],
		"deployables": [
			{
				"name": "磁力铁蒺藜",
				"type": "Mine",
				"detail": "当一名角色经过或移动至邻接此地雷的位置时，其必须进行一次敏捷豁免，否则此地雷会附着在其身上并造成 1d3 AP 动能伤害。被附着的角色处于受损状态，且每自主移动 1 空间便承受 1 点 AP 动能伤害，上限为 5 点。角色可在自己回合内消耗一个快速动作，通过一次敏捷豁免将磁力铁蒺藜从自身剥离。所有地雷在场景结束时自动脱落。",
				"activation": "Quick"
			}
		],
		"description": "磁力铁蒺藜基于传统铁蒺藜技术打造，利用其强大的铁磁特征牢牢吸附在目标身上。一旦嵌入装甲，受害者的任何移动都会将尖刺压入得更深，迫使其必须尽快将其清除。"
	},
	{
		"id": "ms_sv_blinkblade_slice",
		"name": "Blinkblade Slice",
		"zh_name": "霎刃斩切",
		"source": "HA",
		"license": "Koremasa",
		"license_id": "mf_sv_koremasa",
		"license_level": 2,
		"type": "System",
		"sp": 3,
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
				"name": "斩切",
				"activation": "Quick",
				"detail": "消耗一次充能，沿直线移动至多 5 空间，无视地形惩罚、可穿过其他角色，且无视反应与交战。任何被你穿过的敌对角色都必须进行一次机体豁免，否则承受 3 点动能伤害并被施加锁定。"
			}
		],
		"description": "这柄集成有霎间技术的短刃能让使用者在高速突进的同时直接穿透敌方作战单位。它还具备一项额外优势：当能量导入使用者体内时，刀刃会随持有者同步移动并在实空间中显形。虽然从技术上讲，即便剥离这些霎间机能，它也仍是一把完全可用的佩剑，但其在反复撞击下极易失稳的倾向，使其终究被降格为辅助选项，由更可靠的主战装备取而代之。"
	},
	{
		"id": "ms_sv_phase_cloud",
		"name": "Phase Cloud",
		"zh_name": "相位烟云",
		"source": "HA",
		"license": "Koremasa",
		"license_id": "mf_sv_koremasa",
		"license_level": 1,
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_limited",
				"val": 1
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "你获得「消遁」反应。",
		"actions": [
			{
				"name": "消遁",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你受到来自感应范围内一名敌对角色的伤害。",
				"detail": "消耗一次充能，以你为中心的一片溅射 1 区域被烟雾笼罩。区域内的所有物体与角色均获得软性掩护，直到你下一回合结束，届时烟雾消散。你可以瞬间移动至射程 5 内的一个自由空间。"
			}
		],
		"description": "相位烟云系统融合了多项哈里逊兵工厂专利技术，能在危急局势下提供可靠的脱身手段。每个气罐启动时都会炸开一团浓密烟雾，专门设计用于最大限度地干扰瞄准系统；同时还会触发一次短距霎间跃迁充能，将使用者送往更有利的位置。"
	},
	{
		"id": "ms_sv_brigid_class_nhp",
		"name": "Brigid-Class NHP",
		"zh_name": "布里吉德级 NHP",
		"source": "IPS-N",
		"license": "Hazard",
		"license_id": "mf_sv_hazard",
		"license_level": 3,
		"type": "AI",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 4
			},
			{
				"id": "tg_ai"
			}
		],
		"effect": "你的机甲获得 AI 标签以及“集结号令”快速动作。",
		"actions": [
			{
				"name": "集结号令",
				"activation": "Quick",
				"detail": "每场景 1 次，消耗 1 次充能，令你感应范围内一名目标友方机甲角色清除非由自身造成的受损、离散与缓慢状态。若其处于伏卧状态，则立刻起身。其可清除 1d6+1 热度。"
			}
		],
		"description": "布里吉德级NHP被设计为一名全能战场伴侣，融合了IPS-N在快速适应与目标导向设计上的最新成果。布里吉德能够始终保持在线陪伴，作为战友在交战内外提供精神鼓舞与战术建议。她们往往性格友善、乐于扶持且极具保护欲，再加上在棘手局势下力挽狂澜的能力，令许多驾驶员将其视为战场上的守护天使。\n“懦夫畏惧死亡\n勇者畏惧失败\n[二者皆无需畏惧] 布里吉德如是说，\n[唯有当你准备好时才会直面它们，绝不早于那一刻]”"
	},
	{
		"id": "ms_sv_emergency_armature",
		"name": "Emergency Armature",
		"zh_name": "应急护甲",
		"source": "IPS-N",
		"license": "Hazard",
		"license_id": "mf_sv_hazard",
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
		"effect": "你获得“激活应急护甲”反应。",
		"actions": [
			{
				"name": "激活应急护甲",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你受到来自敌对角色的伤害。",
				"detail": "消耗 1 次充能，你将即将承受的伤害减少 1d6，并可移动 2 格。此次移动无视交战且不会触发反应。"
			}
		],
		"description": "应急护甲组件由快速打印装甲板构成，旨在为保住驾驶员性命提供另一重冗余防护。它原本还设计了维修功能，但测试表明大多数驾驶员更看重其预防性防护特征，因此维修模块被移除以尽可能保持系统轻量化。"
	},
	{
		"id": "ms_sv_wide_gaze_networks",
		"name": "Wide Gaze Networks",
		"zh_name": "广视网络",
		"source": "HORUS",
		"license": "Naga",
		"license_id": "mf_sv_naga",
		"license_level": 1,
		"type": "Tech",
		"sp": 2,
		"actions": [
			{
				"name": "脉冲探测",
				"activation": "Invade",
				"detail": "你的目标进入锁定状态。直到你下个回合结束前，只要该目标处于锁定状态，其同时陷入受损状态。"
			},
			{
				"name": "催眠",
				"activation": "Invade",
				"detail": "你可以立刻对目标执行扫描。盟友角色对该目标发动攻击时，无论武器是否具有智慧标签，均可自由选择针对其回避或电子防御。此效果持续至该目标以快速动作通过一次系统检定为止。"
			}
		],
		"description": "集成在凝视网络中的这套系统套件可提供对敌对部队的实时追踪，并持续广播敌方位置。然而，目标锁定反复生成的提示杂音却引来了层出不穷的抱怨——许多驾驶员报告说，他们甚至在梦中都能听见那阵声响。"
	},
	{
		"id": "ms_sv_green_tide",
		"name": "Green Tide",
		"zh_name": "绿潮",
		"source": "HORUS",
		"license": "Naga",
		"license_id": "mf_sv_naga",
		"license_level": 2,
		"type": "Tech",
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
		"actions": [
			{
				"name": "奔涌集群",
				"activation": "Quick",
				"detail": "消耗1点充能。感应范围内的一处溅射1区域被一层绿涌集群覆盖。直到你下个回合结束前，至少部分身处该区域内开始其回合的盟友角色，或在每轮中首次移入该区域的盟友角色，可以立刻以反应移动至多等同于其速度的距离。此移动不受缓慢或固定状态影响。"
			}
		],
		"description": "“尔身无物得消散，盖因尔于吾掌下那冷酷翻涌的泡沫漩涡之中，已足够诡谲奇绝。”"
	}
];

const mods = [
	{
		"id": "mm_sv_greenlight_projection",
		"name": "Greenlight Projection",
		"zh_name": "绿光投射",
		"source": "HA",
		"license": "Leoleth",
		"license_id": "mf_sv_leoleth",
		"license_level": 3,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "选择一件近战武器：1/轮，当你用该武器命中一名角色后，你承受 1 点燃烧，目标承受 3 点燃烧。",
		"allowed_types": [
			"Melee"
		],
		"description": "以汝之狂怒会心一击，劈裂烈日！"
	},
	{
		"id": "mm_sv_ripper_mod",
		"name": "Ripper Mod",
		"zh_name": "撕裂者改装",
		"source": "IPS-N",
		"license": "Fitzgerald",
		"license_id": "mf_sv_fitzgerald",
		"license_level": 2,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			}
		],
		"effect": "此武器对拥有至少 1 点装甲的目标造成 +1d6 额外伤害。使用此武器进行的攻击失去 AP 标签，且无法通过任何方式获得 AP。",
		"allowed_types": [
			"Cannon",
			"Rifle",
			"CQB"
		],
		"removed_tags": [
			"tg_ap"
		],
		"description": "专为粉碎重甲目标而打造的杰作设计。所有弹药均包覆实心钨弹壳，内腔填充聚能装药战斗部。遗憾的是，由于触发战斗部起爆需要特定条件，撕裂者弹药面对无甲目标时并无显著优势。"
	},
	{
		"id": "mm_sv_ddmr",
		"name": "DDMR",
		"zh_name": "DDMR",
		"source": "SSC",
		"license": "Primrose",
		"license_id": "mf_sv_primrose",
		"license_level": 2,
		"sp": 3,
		"tags": [
			{
				"id": "tg_mod"
			}
		],
		"effect": "此武器获得 +1 威胁。每轮1次，当你使用安装了此改装的武器命中目标时，下一次针对你的攻击获得 +1 难度，持续至你下回合开始。",
		"allowed_types": [
			"Melee"
		],
		"allowed_sizes": [
			"Heavy",
			"Superheavy"
		],
		"added_range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"description": "专为近战单位设计的特制改装件，DDMR——即“碎屑剥离磁力神盾（Debris Detachment Magnetic Aegis）”——能为所挂载的武器增添额外分量与攻击距离。然而它的核心功能在于其铁磁流体核心：一旦撞击目标，飞溅的碎屑就会被拉回使用者身侧并悬浮于周遭空中。这片微粒场能够吸收零散打击，在贴身肉搏时为使用者提供额外防护。\n[>//:既然最后一个词是神盾（Aegis），那它为什么叫DDMR？\n[>//:闭嘴\n//<]"
	},
	{
		"id": "mm_sv_juxtaposition_augments",
		"name": "Juxtaposition Augments",
		"zh_name": "并置增幅模组",
		"source": "HA",
		"license": "Koremasa",
		"license_id": "mf_sv_koremasa",
		"license_level": 3,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			}
		],
		"effect": "处于超温危域时，你每轮可以重掷该武器发动的第一次攻击，但必须保留第二次的结果。",
		"allowed_types": [
			"Melee"
		],
		"allowed_sizes": [
			"Auxiliary",
			"Main",
			"Heavy"
		],
		"description": "早在广播出现之前，哈里逊兵工厂的超因果改装体系就已相当成熟；如今在引入新的变量技术后，更是迈上了新的台阶。通过在高压环境下强行引发直接的时间位移，该增幅模组能够进行最优差分运算，从而最大限度确保一击命中。此类技术受到严格管制：仅有少数精选驾驶员能获授制造代码，且必须接受定期时间稽查以避免引发因果律问题。"
	},
	{
		"id": "mm_sv_statistical_compensator",
		"name": "Statistical Compensator",
		"zh_name": "统计学补偿器",
		"source": "IPS-N",
		"license": "Hazard",
		"license_id": "mf_sv_hazard",
		"license_level": 2,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"effect": "当你使用装有此改装的武器进行攻击掷骰时，你可以消耗 1 次充能，使该次攻击获得 +2 可靠（Reliable）。",
		"allowed_sizes": [
			"Main",
			"Heavy",
			"Superheavy"
		],
		"description": "统计学补偿器是IPS-N短暂涉足超因果技术的产物。虽然真正具备超因果性质的迭代版本全都在测试中被淘汰了，但它的运作仍建立在相似的支点上——无可回避的火力倾泻。补偿器本身由一台小型火控计算机与供弹修正装置构成，通过适时补射额外的弹药，能够针对目标的意外移动做出修正，从而在未命中时也能带来稳定得多的战果。"
	},
	{
		"id": "mm_sv_bounded_automatic_targeting_systems",
		"name": "Bounded Automatic Targeting Systems",
		"zh_name": "限域自动瞄准系统",
		"source": "HORUS",
		"license": "Naga",
		"license_id": "mf_sv_naga",
		"license_level": 3,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "每轮1次，当你以消耗锁定的攻击命中目标时，你可以消耗1点充能；若如此做，此次命中视为会心一击。由此造成的伤害不会掷两次骰。若该次命中原本就已经是会心一击，则你直接造成可能的最大伤害值。",
		"allowed_types": [
			"Melee",
			"Rifle",
			"Nexus"
		],
		"allowed_sizes": [
			"Auxiliary",
			"Main",
			"Heavy"
		],
		"restricted_sizes": [
			"Superheavy"
		],
		"description": "（LRL.9d.GRL2）[音频，时长：2:04][日期：空]（Teplog房间 SPR）\n“他就像一缕烟，某种变幻莫测的邪恶之物，盗中之盗，万王之王，对吧？所以记住这一点：当它说他选择死去、离去、然后再次死去时，那一定意味着什么。肯定意味着什么，因为它一直在反复提及这件事，而且我开始越来越多地思考它了，甚至在睡梦里都在想。我觉得自己离破译它只差一步之遥，答案就在嘴边，可就是差临门一脚。我们从OCTP那里拿到了那份双重纳米机械文件，记得那些子弹吗？它们同时包含两种类型，却融合成了一个整体，就像它描述的他那样。我们必须继续深挖，我们快到了，我能感觉到。你一定要相信我。”"
	}
];

module.exports = { PACK, BOOK_ID, frames, weapons, systems, mods };
